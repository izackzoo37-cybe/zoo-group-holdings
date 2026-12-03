"use client";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { site } from "@/config/site";

const lines = ["Building Enterprises.", "Creating Value.", "Shaping the Future."];

export function Hero() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, reduce ? 0 : 120]);

  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-obsidian text-white">
      {/* Abstract architectural backdrop: CSS-only, no image weight */}
      <motion.div aria-hidden style={{ y }} className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_30%,rgba(212,175,55,0.14),transparent_55%)]" />
        <svg className="absolute right-[-10%] top-0 h-full w-[70%] opacity-[0.18]" viewBox="0 0 600 900" fill="none" preserveAspectRatio="xMidYMid slice">
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <motion.path key={i} d={`M${80 + i * 70} 900 L${80 + i * 70} ${520 - i * 55} L${300 + i * 40} ${120 + i * 20}`} stroke="#D4AF37" strokeWidth="1"
              initial={reduce ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2.2, delay: 0.4 + i * 0.12, ease: "easeOut" }} />
          ))}
        </svg>
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-obsidian to-transparent" />
      </motion.div>

      <div className="container-x relative z-10 pb-20 pt-32">
        <motion.p className="eyebrow" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
          {site.tagline}
        </motion.p>
        <h1 className="h-display mt-6 text-[clamp(2.75rem,8vw,6.5rem)]" aria-label={site.statement}>
          {lines.map((l, i) => (
            <span key={l} className="block overflow-hidden pb-1" aria-hidden>
              <motion.span className={`block ${i === 1 ? "text-gold" : ""}`} initial={reduce ? false : { y: "105%" }} animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 0.2 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}>
                {l}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.p className="mt-8 max-w-xl text-base leading-relaxed text-white/70 md:text-lg" initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.8 }}>
          {site.heroIntro}
        </motion.p>
        <motion.div className="mt-10 flex flex-col gap-4 sm:flex-row" initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1 }}>
          <Link href="/businesses" className="btn btn-gold">Explore Our Businesses</Link>
          <Link href="/partnerships" className="btn btn-ghost">Partner With Us</Link>
        </motion.div>
      </div>
    </section>
  );
}
