import type { Metadata } from "next";
import { Mail, Phone, MessageCircle } from "lucide-react";
import { PageHeader, Section } from "@/components/ui";
import { EnquiryForm } from "@/components/EnquiryForm";
import { site } from "@/config/site";

export const metadata: Metadata = { title: "Contact", description: "Contact Zoo Group Holdings by email, phone or WhatsApp.", alternates: { canonical: "/contact" } };

export default function Contact() {
  return (
    <>
      <PageHeader eyebrow="Contact" title="Get in touch." />
      <Section tone="ivory">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.4fr]">
          <div className="space-y-6">
            <a href={`mailto:${site.email}`} className="flex items-center gap-4 border border-obsidian/10 bg-white p-5 hover:border-gold"><Mail className="text-gold-muted" /><span>{site.email}</span></a>
            <a href={`tel:${site.phoneTel}`} className="flex items-center gap-4 border border-obsidian/10 bg-white p-5 hover:border-gold"><Phone className="text-gold-muted" /><span>{site.phoneDisplay}</span></a>
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 border border-obsidian/10 bg-white p-5 hover:border-gold"><MessageCircle className="text-gold-muted" /><span>Message on WhatsApp</span></a>
            {site.address && <div className="border border-obsidian/10 bg-white p-5"><p className="eyebrow">Location</p><p className="mt-2">{site.address}</p></div>}
          </div>
          <EnquiryForm />
        </div>
      </Section>
    </>
  );
}
