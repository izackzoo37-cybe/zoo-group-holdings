import type { Metadata } from "next";
import { PageHeader, Section } from "@/components/ui";
import { site } from "@/config/site";

export const metadata: Metadata = { title: "Privacy Policy", description: "How Zoo Group Holdings collects and protects personal data.", alternates: { canonical: "/privacy" } };

export default function Privacy() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Privacy Policy" />
      <Section tone="ivory">
        <div className="mx-auto max-w-2xl space-y-6 leading-relaxed text-obsidian/80">
          <p className="rounded border border-gold/50 bg-white p-4 text-sm">Draft for review: this policy reflects the data this website currently collects and should be reviewed by a qualified Kenyan legal adviser before launch.</p>
          <h2 className="font-serif text-3xl">Who we are</h2>
          <p>{site.name} is the data controller for personal data collected through this website. Contact: <a className="underline" href={`mailto:${site.email}`}>{site.email}</a>.</p>
          <h2 className="font-serif text-3xl">What we collect</h2>
          <p>Only what you submit through our forms: name, email, phone (optional), organisation (optional), your message and, for career applications, a CV you upload. We may record your IP address temporarily for rate limiting and spam prevention.</p>
          <h2 className="font-serif text-3xl">Why and on what basis</h2>
          <p>We use your data to respond to enquiries and to assess applications, based on your consent, which you give when submitting a form, and our legitimate interest in running the business, consistent with the Kenya Data Protection Act, 2019.</p>
          <h2 className="font-serif text-3xl">Retention and sharing</h2>
          <p>We keep enquiries only as long as needed to handle them and for reasonable record keeping. We do not sell personal data. Our email delivery provider processes submissions on our behalf.</p>
          <h2 className="font-serif text-3xl">Your rights</h2>
          <p>You may request access, correction or deletion of your data, withdraw consent, or object to processing by contacting us. You may also complain to the Office of the Data Protection Commissioner of Kenya.</p>
          <h2 className="font-serif text-3xl">Cookies and analytics</h2>
          <p>This website does not currently set advertising cookies. If privacy-conscious analytics are added, this policy will be updated.</p>
        </div>
      </Section>
    </>
  );
}
