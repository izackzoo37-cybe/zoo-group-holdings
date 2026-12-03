"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { nav } from "@/config/site";
import { activeBusinesses } from "@/content/businesses";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);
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

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${solid ? "bg-obsidian/95 backdrop-blur border-b border-white/10" : "bg-transparent"}`}>
      <div className="container-x flex h-[76px] items-center justify-between">
        <Link href="/" aria-label="Zoo Group Holdings home"><Logo /></Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 xl:flex">
          {nav.filter((n) => n.href !== "/").map((n) =>
            n.mega ? (
              <div key={n.href} className="relative" onMouseEnter={() => setMega(true)} onMouseLeave={() => setMega(false)}>
                <Link href={n.href} className="flex items-center gap-1 font-display text-[11px] font-medium uppercase tracking-[0.18em] text-white/80 hover:text-gold"
                  aria-haspopup="true" aria-expanded={mega}>
                  {n.label}<ChevronDown size={13} />
                </Link>
                <AnimatePresence>
                  {mega && (
                    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: 0.2 }}
                      className="absolute left-1/2 top-full w-[420px] -translate-x-1/2 pt-5">
                      <ul className="border border-white/10 bg-obsidian p-3 shadow-2xl">
                        {activeBusinesses().map((b) => (
                          <li key={b.slug}>
                            <Link href={`/businesses/${b.slug}`} className="block px-4 py-3 hover:bg-white/5">
                              <span className="block font-display text-[12px] font-semibold text-white">{b.name}</span>
                              <span className="block text-[12px] text-white/50">{b.industry}</span>
                            </Link>
                          </li>
                        ))}
                        <li><Link href="/businesses" className="block px-4 py-3 font-display text-[11px] uppercase tracking-[0.18em] text-gold">View all businesses →</Link></li>
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link key={n.href} href={n.href}
                className={`font-display text-[11px] font-medium uppercase tracking-[0.18em] hover:text-gold ${pathname === n.href ? "text-gold" : "text-white/80"}`}>
                {n.label}
              </Link>
            )
          )}
          <Link href="/partnerships" className="btn btn-gold !min-h-[40px] !px-5 !text-[11px]">Partner With Us</Link>
        </nav>

        <button className="text-white xl:hidden" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu">
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div id="mobile-menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-x-0 top-[76px] bottom-0 overflow-y-auto bg-obsidian xl:hidden">
            <nav aria-label="Mobile" className="container-x flex flex-col py-6">
              {nav.map((n) => (
                <Link key={n.href} href={n.href} className="border-b border-white/10 py-4 font-serif text-3xl font-light text-white">{n.label}</Link>
              ))}
              <Link href="/partnerships" className="btn btn-gold mt-8">Partner With Us</Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
