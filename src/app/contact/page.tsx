import type { Metadata } from "next";
import { Mail, Phone, MessageCircle } from "lucide-react";
import { PageHeader, Section } from "@/components/ui";
import { EnquiryForm } from "@/components/EnquiryForm";
import { site } from "@/config/site";

export const metadata: Metadata = { title: "Contact", description: "Contact Zoo Group Holdings by email, phone or WhatsApp.", alternates: { canonical: "/contact" } };

export default function Contact() {
  return (
    <>
      <PageHeader eyebrow="Contact" title="Get in touch." intro="Reach us directly or send a message using the form. Partnership and investment enquiries are welcome." />
      <Section tone="ivory">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="font-serif text-3xl">Direct contact</h2>
            <ul className="mt-6 space-y-4">
              {[
                { Icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
                { Icon: Phone, label: "Phone", value: site.phoneDisplay, href: `tel:${site.phoneTel}` },
                { Icon: MessageCircle, label: "WhatsApp", value: "Message us on WhatsApp", href: site.whatsapp, external: true },
              ].map(({ Icon, label, value, href, external }) => (
                <li key={label}>
                  <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="card card-link group flex items-center gap-4 p-5">
                    <span className="grid h-11 w-11 shrink-0 place-items-center bg-ivory text-gold-deep transition-colors group-hover:bg-obsidian group-hover:text-gold"><Icon size={20} aria-hidden /></span>
                    <span className="min-w-0">
                      <span className="eyebrow block">{label}</span>
                      <span className="mt-1 block break-words">{value}</span>
                    </span>
                    {external && <span className="sr-only">(opens in a new tab)</span>}
                  </a>
                </li>
              ))}
              {site.address && <li className="card p-5"><p className="eyebrow">Location</p><p className="mt-2">{site.address}</p></li>}
            </ul>
          </div>
          <div>
            <h2 className="font-serif text-3xl">Send a message</h2>
            <div className="mt-6">
          <EnquiryForm />
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
