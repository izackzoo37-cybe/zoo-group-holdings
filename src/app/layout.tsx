import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/montserrat";
import "@fontsource/cormorant-garamond/300.css";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { site } from "@/config/site";
import { RevealScript } from "@/components/Reveal";


export const viewport: Viewport = { themeColor: "#080808", width: "device-width", initialScale: 1 };

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | ${site.tagline}`, template: `%s | ${site.name}` },
  description: site.heroIntro,
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: site.name, locale: "en_KE", url: site.url, title: site.name, description: site.supporting, images: ["/brand/zoo-logo-full.png"] },
  twitter: { card: "summary_large_image", title: site.name, description: site.supporting, images: ["/brand/zoo-logo-full.png"] },
  robots: { index: true, follow: true },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  logo: `${site.url}/brand/zoo-mark.png`,
  description: site.supporting,
  email: site.email,
  telephone: site.phoneTel,
  areaServed: "KE",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><RevealScript /></head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-gold focus:px-4 focus:py-3 focus:font-display focus:text-xs focus:font-semibold focus:uppercase focus:tracking-[0.18em] focus:text-obsidian">Skip to content</a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        <Navbar />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
