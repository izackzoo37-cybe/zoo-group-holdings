import type { Metadata } from "next";
import { PageHeader, Section, Heading } from "@/components/ui";
import { EnquiryForm } from "@/components/EnquiryForm";
import { enquiryTypes } from "@/lib/enquiry";

export const metadata: Metadata = { title: "Partnerships", description: "Partner with Zoo Group Holdings: business, institutional, corporate and investment discussions.", alternates: { canonical: "/partnerships" } };

export default function Partnerships() {
  return (
    <>
      <PageHeader eyebrow="Partnerships" title="Let’s build something that creates lasting value." intro="We welcome business partnerships, institutional collaboration, corporate client enquiries, investment discussions and general proposals." />
      <Section tone="ivory">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.3fr]">
          <Heading eyebrow="Get in touch" title="Start the conversation." />
          <div id="enquiry" className="scroll-mt-28"><EnquiryForm defaultType="Business partnership" types={enquiryTypes.filter((t) => t !== "Career application" && t !== "General enquiry")} /></div>
        </div>
      </Section>
    </>
  );
}
