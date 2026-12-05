import Image from "next/image";

/** Uses the approved logo files in /public/brand. Replace those files to update everywhere. */
export function LogoMark({ size = 44, priority = false }: { size?: number; priority?: boolean }) {
  return <Image src="/brand/zoo-mark.png" alt="" width={size} height={size} priority={priority} />;
}

/** Decorative inside a labelled link: the visible text already reads "Zoo Group Holdings". */
export function Logo({ tone = "dark", priority = false }: { tone?: "dark" | "light"; priority?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <LogoMark size={40} priority={priority} />
      <span className="leading-none">
        <span className={`block font-display text-[17px] font-semibold tracking-tight ${tone === "dark" ? "text-white" : "text-obsidian"}`}>
          Zoo Group
        </span>
        <span className="mt-1 block font-display text-[9px] font-medium uppercase tracking-[0.42em] text-gold">Holdings</span>
      </span>
    </span>
  );
}
