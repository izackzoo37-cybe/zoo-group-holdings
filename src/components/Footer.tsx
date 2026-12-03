import Link from "next/link";
import { Logo } from "./Logo";
import { nav, site } from "@/config/site";
import { activeBusinesses } from "@/content/businesses";

export function Footer() {
  return (
    <footer className="bg-obsidian text-white/70">
      <div className="container-x grid gap-12 py-20 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo />
          <p className="mt-6 max-w-sm text-sm leading-relaxed">{site.supporting}</p>
          {site.socials.length > 0 && (
            <ul className="mt-6 flex gap-4">
              {site.socials.map((s) => (<li key={s.href}><a href={s.href} rel="noopener noreferrer" target="_blank" className="hover:text-gold">{s.label}</a></li>))}
            </ul>
          )}
        </div>
        <div>
          <h2 className="eyebrow mb-5">Navigate</h2>
          <ul className="space-y-3 text-sm">
            {nav.map((n) => (<li key={n.href}><Link href={n.href} className="hover:text-gold">{n.label}</Link></li>))}
            <li><Link href="/leadership" className="hover:text-gold">Leadership</Link></li>
            <li><Link href="/careers" className="hover:text-gold">Careers</Link></li>
            <li><Link href="/partnerships" className="hover:text-gold">Partnerships</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="eyebrow mb-5">Businesses</h2>
          <ul className="space-y-3 text-sm">
            {activeBusinesses().map((b) => (<li key={b.slug}><Link href={`/businesses/${b.slug}`} className="hover:text-gold">{b.name}</Link></li>))}
          </ul>
        </div>
        <div>
          <h2 className="eyebrow mb-5">Contact</h2>
          <ul className="space-y-3 text-sm">
            <li><a href={`mailto:${site.email}`} className="hover:text-gold">{site.email}</a></li>
            <li><a href={`tel:${site.phoneTel}`} className="hover:text-gold">{site.phoneDisplay}</a></li>
            <li><a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-gold">WhatsApp</a></li>
            {site.address && <li>{site.address}</li>}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-6 text-xs md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p className="flex gap-6">
            <Link href="/privacy" className="hover:text-gold">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-gold">Terms &amp; Conditions</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
