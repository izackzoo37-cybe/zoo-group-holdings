import Image from "next/image";

/** Uses the approved logo files in /public/brand. Replace those files to update everywhere. */
export function LogoMark({ size = 44 }: { size?: number }) {
  return <Image src="/brand/zoo-mark.png" alt="" width={size} height={size} priority />;
}

export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <span className="flex items-center gap-3" aria-label="Zoo Group Holdings">
      <LogoMark size={40} />
      <span className="leading-none">
        <span className={`block font-display text-[17px] font-semibold tracking-tight ${tone === "dark" ? "text-white" : "text-obsidian"}`}>
          Zoo Group
        </span>
        <span className="mt-1 block font-display text-[9px] font-medium uppercase tracking-[0.42em] text-gold">Holdings</span>
      </span>
    </span>
  );
}
