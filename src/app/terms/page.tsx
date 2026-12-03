import type { Metadata } from "next";
import { PageHeader, Section } from "@/components/ui";
import { site } from "@/config/site";

export const metadata: Metadata = { title: "Terms and Conditions", description: "Terms of use for the Zoo Group Holdings website.", alternates: { canonical: "/terms" } };

export default function Terms() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Terms and Conditions" />
      <Section tone="ivory">
        <div className="mx-auto max-w-2xl space-y-6 leading-relaxed text-obsidian/80">
          <p className="rounded border border-gold/50 bg-white p-4 text-sm">Draft for review: please have a qualified Kenyan legal adviser review before launch.</p>
          <h2 className="font-serif text-3xl">Use of this website</h2>
          <p>This website is operated by {site.name}. By using it you agree to these terms. Content is provided for general information only and is not financial, legal or investment advice.</p>
          <h2 className="font-serif text-3xl">No offer of investment</h2>
          <p>Nothing on this website is an offer or solicitation to invest. {site.name} is not presented as a licensed investment manager, regulated fund or public investment scheme.</p>
          <h2 className="font-serif text-3xl">Intellectual property</h2>
          <p>Names, logos and content on this site belong to {site.name} or its businesses and may not be reused without permission.</p>
          <h2 className="font-serif text-3xl">External links</h2>
          <p>Subsidiary and third-party sites linked here are operated independently and have their own terms and policies.</p>
          <h2 className="font-serif text-3xl">Liability</h2>
          <p>We take care to keep information accurate but provide it without warranty. To the extent permitted by Kenyan law, we are not liable for loss arising from reliance on it.</p>
          <h2 className="font-serif text-3xl">Governing law</h2>
          <p>These terms are governed by the laws of Kenya. Questions: <a className="underline" href={`mailto:${site.email}`}>{site.email}</a>.</p>
        </div>
      </Section>
    </>
  );
}
