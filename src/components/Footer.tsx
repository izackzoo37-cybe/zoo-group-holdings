import Link from "next/link";
import { Logo } from "./Logo";
import { nav, site } from "@/config/site";
import { activeBusinesses } from "@/content/businesses";

export function Footer() {
  return (
    <footer className="bg-obsidian text-white/70">
      <div className="container-x grid gap-12 py-20 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Link href="/" aria-label="Zoo Group Holdings, home" className="inline-block"><Logo /></Link>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/70">{site.supporting}</p>
          {site.socials.length > 0 && (
            <ul className="mt-6 flex gap-4">
              {site.socials.map((s) => (<li key={s.href}><a href={s.href} rel="noopener noreferrer" target="_blank" className="inline-flex min-h-[40px] items-center hover:text-gold">{s.label}</a></li>))}
            </ul>
          )}
        </div>
        <div>
          <h2 className="eyebrow mb-5">Navigate</h2>
          <ul className="space-y-1 text-sm">
            {nav.map((n) => (<li key={n.href}><Link href={n.href} className="inline-flex min-h-[40px] items-center hover:text-gold">{n.label}</Link></li>))}
            <li><Link href="/leadership" className="inline-flex min-h-[40px] items-center hover:text-gold">Leadership</Link></li>
            <li><Link href="/careers" className="inline-flex min-h-[40px] items-center hover:text-gold">Careers</Link></li>
            <li><Link href="/partnerships" className="inline-flex min-h-[40px] items-center hover:text-gold">Partnerships</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="eyebrow mb-5">Businesses</h2>
          <ul className="space-y-1 text-sm">
            {activeBusinesses().map((b) => (<li key={b.slug}><Link href={`/businesses/${b.slug}`} className="inline-flex min-h-[40px] items-center hover:text-gold">{b.name}</Link></li>))}
          </ul>
        </div>
        <div>
          <h2 className="eyebrow mb-5">Contact</h2>
          <ul className="space-y-1 text-sm">
            <li><a href={`mailto:${site.email}`} className="inline-flex min-h-[40px] items-center hover:text-gold">{site.email}</a></li>
            <li><a href={`tel:${site.phoneTel}`} className="inline-flex min-h-[40px] items-center hover:text-gold">{site.phoneDisplay}</a></li>
            <li><a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[40px] items-center hover:text-gold">WhatsApp<span className="sr-only"> (opens in a new tab)</span></a></li>
            {site.address && <li>{site.address}</li>}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-6 text-xs md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p className="flex flex-wrap gap-x-6">
            <Link href="/privacy" className="inline-flex min-h-[40px] items-center hover:text-gold">Privacy Policy</Link>
            <Link href="/terms" className="inline-flex min-h-[40px] items-center hover:text-gold">Terms &amp; Conditions</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
