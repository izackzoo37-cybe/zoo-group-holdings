"use client";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { site } from "@/config/site";

const lines = ["Building Enterprises.", "Creating Value.", "Shaping the Future."];
const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export function Hero() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, reduce ? 0 : 120]);

  return (
    <section aria-label="Introduction" className="on-dark relative flex min-h-[100svh] items-center overflow-hidden bg-obsidian text-white">
      {/* Photographic backdrop. Overlays keep the headline at AA contrast; parallax is a progressive enhancement. */}
      <motion.div aria-hidden style={{ y }} className="absolute inset-0 -bottom-[120px]">
        <Image src="/brand/hero-background.webp" alt="" fill priority sizes="100vw" quality={80}
          className="anim-hero-bg object-cover object-[50%_45%]" />
      </motion.div>
      {/* Mobile: text spans the full width, so dim the whole photo evenly. Desktop: dark on the text side, photo shows on the right. */}
      <div aria-hidden className="absolute inset-0 bg-obsidian/70 lg:bg-obsidian/35" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/75 to-obsidian/20 lg:via-obsidian/80 lg:to-transparent" />
      <div aria-hidden className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-obsidian/80 to-transparent" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-obsidian to-transparent" />

      {/* Gold architectural lines, drawn in on load above the photo. Decorative only. */}
      <motion.div aria-hidden style={{ y }} className="pointer-events-none absolute inset-0">
        <svg className="absolute right-[-10%] top-0 h-full w-[70%] opacity-[0.3]" viewBox="0 0 600 900" fill="none" preserveAspectRatio="xMidYMid slice">
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <motion.path key={i} d={`M${80 + i * 70} 900 L${80 + i * 70} ${520 - i * 55} L${300 + i * 40} ${120 + i * 20}`} stroke="#D4AF37" strokeWidth="1"
              initial={reduce ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2.2, delay: 0.4 + i * 0.12, ease: "easeOut" }} />
          ))}
        </svg>
      </motion.div>

      <div className="container-x relative z-10 pb-24 pt-32">
        <p className="eyebrow anim-fade-up">{site.tagline}</p>
        <h1 className="h-display mt-6 text-[clamp(2.75rem,8vw,6.5rem)]">
          {lines.map((l, i) => (
            <span key={l} className="block overflow-hidden pb-[0.08em]">
              <span className={`anim-rise block ${i === 1 ? "text-gold" : ""}`} style={d(200 + i * 150)}>{l}</span>
            </span>
          ))}
        </h1>
        <p className="anim-fade-up mt-8 max-w-xl text-base leading-relaxed text-white/75 md:text-lg" style={d(750)}>
          {site.heroIntro}
        </p>
        <div className="anim-fade-up mt-10 flex flex-col gap-4 sm:flex-row" style={d(900)}>
          <Link href="/businesses" className="btn btn-gold">Explore Our Businesses</Link>
          <Link href="/partnerships" className="btn btn-ghost">Partner With Us</Link>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-6 hidden justify-center md:flex">
        <a href="#the-group" className="anim-fade-up flex flex-col items-center gap-2 p-2 font-display text-[10px] uppercase tracking-[0.3em] text-white/60 hover:text-gold" style={d(1300)}>
          Scroll
          <span aria-hidden className="anim-cue block h-8 w-px bg-gradient-to-b from-gold to-transparent" />
        </a>
      </div>
    </section>
  );
}
