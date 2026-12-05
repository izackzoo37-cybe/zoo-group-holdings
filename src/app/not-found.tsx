import Link from "next/link";
import { PageHeader, Section } from "@/components/ui";

const helpful = [["Our Businesses", "/businesses"], ["About Us", "/about"], ["Insights", "/insights"], ["Contact", "/contact"]];

export default function NotFound() {
  return (
    <>
      <PageHeader eyebrow="404" title="Page not found." intro="The page you were looking for may have moved or no longer exists." />
      <Section tone="ivory">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <Link href="/" className="btn btn-dark self-start">Return home</Link>
          <nav aria-label="Helpful links">
            <p className="eyebrow">Or try</p>
            <ul className="mt-3 flex flex-wrap gap-x-8">
              {helpful.map(([l, h]) => <li key={h}><Link href={h} className="inline-flex min-h-[44px] items-center font-serif text-2xl hover:text-gold-deep">{l}</Link></li>)}
            </ul>
          </nav>
        </div>
      </Section>
    </>
  );
}
