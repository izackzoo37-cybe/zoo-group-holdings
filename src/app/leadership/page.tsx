import type { Metadata } from "next";
import { PageHeader, Section } from "@/components/ui";
import { leaders, governanceNote } from "@/content/leadership";

export const metadata: Metadata = { title: "Leadership", description: "The leadership of Zoo Group Holdings.", alternates: { canonical: "/leadership" } };

export default function Leadership() {
  const tiers = ["Founder", "Director", "Executive", "Management"] as const;
  return (
    <>
      <PageHeader eyebrow="Leadership" title="The people behind the group." />
      <Section tone="ivory">
        {leaders.length === 0 ? (
          <p className="max-w-2xl text-lg text-obsidian/70">Leadership profiles will be published here once names, positions, photographs and biographies are confirmed. {governanceNote}</p>
        ) : (
          tiers.map((t) => {
            const group = leaders.filter((l) => l.tier === t);
            if (!group.length) return null;
            return (
              <div key={t} className="mb-16">
                <h2 className="eyebrow mb-6">{t}{group.length > 1 ? "s" : ""}</h2>
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                  {group.map((l) => (
                    <article key={l.slug} className="border border-obsidian/10 bg-white">
                      {l.photo && <img src={l.photo} alt={`Portrait of ${l.name}`} className="aspect-[4/5] w-full object-cover" loading="lazy" />}
                      <div className="p-6">
                        <h3 className="font-serif text-3xl">{l.name}</h3>
                        <p className="eyebrow mt-1">{l.role}</p>
                        <p className="mt-4 text-sm leading-relaxed text-obsidian/70">{l.bio}</p>
                        {l.linkedin && <a href={l.linkedin} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-sm underline">LinkedIn</a>}
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            );
          })
        )}
      </Section>
    </>
  );
}
