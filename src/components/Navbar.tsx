"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { nav, site } from "@/config/site";
import { activeBusinesses } from "@/content/businesses";

const isActive = (pathname: string, href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));
const linkBase = "relative font-display text-[11px] font-medium uppercase tracking-[0.18em] hover:text-gold";
const underline = "after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-full after:bg-gold after:content-['']";

export function Navbar() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const megaRef = useRef<HTMLDivElement>(null);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const home = pathname === "/";
  const solid = scrolled || !home || open;

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => { setOpen(false); setMega(false); }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  // Escape closes whichever menu is open and returns focus to its trigger.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (open) { setOpen(false); menuBtn.current?.focus(); }
      if (mega) { setMega(false); megaRef.current?.querySelector<HTMLButtonElement>("button")?.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, mega]);

  // Hover intent: small close delay so moving the pointer to the panel doesn't snap it shut.
  const openMega = () => { clearTimeout(closeTimer.current); setMega(true); };
  const closeMegaSoon = () => { clearTimeout(closeTimer.current); closeTimer.current = setTimeout(() => setMega(false), 120); };

  return (
    <header className={`on-dark fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300 ${solid ? "border-b border-white/10 bg-obsidian/95 backdrop-blur" : "border-b border-transparent bg-transparent"}`}>
      <div className="container-x flex h-[76px] items-center justify-between">
        <Link href="/" aria-label="Zoo Group Holdings, home" className="-m-2 p-2"><Logo priority /></Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 xl:flex">
          {nav.filter((n) => n.href !== "/").map((n) => {
            const active = isActive(pathname, n.href);
            return n.mega ? (
              <div key={n.href} ref={megaRef} className="relative flex items-center" onMouseEnter={openMega} onMouseLeave={closeMegaSoon}
                onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setMega(false); }}>
                <Link href={n.href} aria-current={active ? "page" : undefined}
                  className={`${linkBase} py-2 ${active ? `text-gold ${underline}` : "text-white/85"}`}>
                  {n.label}
                </Link>
                <button type="button" onClick={() => setMega((m) => !m)} aria-expanded={mega} aria-controls="mega-businesses"
                  className="-mr-2 grid h-9 w-8 place-items-center text-white/70 hover:text-gold">
                  <ChevronDown size={14} aria-hidden className={`transition-transform duration-200 ${mega ? "rotate-180" : ""}`} />
                  <span className="sr-only">{mega ? "Hide" : "Show"} businesses</span>
                </button>
                <AnimatePresence>
                  {mega && (
                    <motion.div id="mega-businesses" initial={reduce ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 4, transition: { duration: 0.12 } }}
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute left-1/2 top-full w-[440px] -translate-x-1/2 pt-4">
                      <ul className="border border-white/10 bg-obsidian p-2 shadow-2xl shadow-black/60">
                        {activeBusinesses().map((b) => (
                          <li key={b.slug}>
                            <Link href={`/businesses/${b.slug}`} aria-current={pathname === `/businesses/${b.slug}` ? "page" : undefined}
                              className="group flex items-center justify-between gap-4 px-4 py-3 hover:bg-white/5 focus-visible:bg-white/5">
                              <span>
                                <span className="block font-display text-[13px] font-semibold text-white group-hover:text-gold">{b.name}</span>
                                <span className="mt-0.5 block text-[13px] text-white/60">{b.industry}</span>
                              </span>
                              <ArrowRight size={14} aria-hidden className="shrink-0 text-white/30 transition-transform group-hover:translate-x-1 group-hover:text-gold" />
                            </Link>
                          </li>
                        ))}
                        <li className="mt-1 border-t border-white/10">
                          <Link href="/businesses" className="text-link px-4">View all businesses <ArrowRight size={14} aria-hidden className="icon-move" /></Link>
                        </li>
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link key={n.href} href={n.href} aria-current={active ? "page" : undefined}
                className={`${linkBase} py-2 ${active ? `text-gold ${underline}` : "text-white/85"}`}>
                {n.label}
              </Link>
            );
          })}
          <Link href="/partnerships" className="btn btn-gold btn-sm">Partner With Us</Link>
        </nav>

        <button ref={menuBtn} type="button" className="-mr-2 grid h-12 w-12 place-items-center text-white xl:hidden" onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu">
          {open ? <X size={26} aria-hidden /> : <Menu size={26} aria-hidden />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div id="mobile-menu" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.15 } }}
            className="fixed inset-x-0 bottom-0 top-[76px] overflow-y-auto overscroll-contain bg-obsidian xl:hidden">
            <nav aria-label="Mobile" className="container-x flex min-h-full flex-col py-6">
              <ul>
                {nav.map((n, i) => {
                  const active = isActive(pathname, n.href);
                  return (
                    <motion.li key={n.href} initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.03 * i, duration: 0.3 }}>
                      <Link href={n.href} aria-current={active ? "page" : undefined}
                        className={`flex items-center justify-between border-b border-white/10 py-4 font-serif text-3xl font-light ${active ? "text-gold" : "text-white"}`}>
                        {n.label}
                        {active && <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden />}
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
              <ul className="mt-6 flex flex-wrap gap-x-6 text-sm text-white/70">
                {[["Leadership", "/leadership"], ["Careers", "/careers"], ["Partnerships", "/partnerships"]].map(([l, h]) => (
                  <li key={h}><Link href={h} className="inline-flex min-h-[44px] items-center hover:text-gold">{l}</Link></li>
                ))}
              </ul>
              <div className="mt-auto pt-8">
                <Link href="/partnerships" className="btn btn-gold w-full">Partner With Us</Link>
                <p className="mt-6 text-sm text-white/60">
                  <a href={`mailto:${site.email}`} className="hover:text-gold">{site.email}</a>
                  <span aria-hidden className="mx-2">·</span>
                  <a href={`tel:${site.phoneTel}`} className="hover:text-gold">{site.phoneDisplay}</a>
                </p>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
