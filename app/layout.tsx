import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import localFont from "next/font/local";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/meta";
import "./globals.css";

// Both fonts are downloaded at build time and served from this site (no Google request at runtime).
// Bricolage Grotesque, cut down to Latin, weights 500–700 and optical sizes 24–96 (scripts in README),
// so display sizes get the tight display cut and 24 px headings stay open.
const bricolage = localFont({
  src: "./fonts/bricolage-grotesque-opsz-wght.woff2",
  weight: "500 700",
  variable: "--font-bricolage",
  display: "swap",
});
const plex = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  ...pageMeta({
    title: "Irifly Technologies: software that keeps working",
    description:
      "Software studio in Vadodara building web apps, mobile apps and business systems, and running our own product, Irifly CRM.",
    path: "/",
  }),
  title: { default: "Irifly Technologies: software that keeps working", template: "%s · Irifly" },
};

export const viewport: Viewport = { themeColor: "#F2F6F9" };

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.legalName,
  url: site.url,
  email: site.email,
  telephone: "+918141202375",
  foundingDate: site.founded,
  address: { "@type": "PostalAddress", addressLocality: site.city, addressRegion: site.state, addressCountry: "IN" },
  sameAs: [site.social.linkedin, site.social.instagram].filter(Boolean),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${bricolage.variable} ${plex.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only z-50 rounded-[var(--radius-control)] bg-ink px-4 py-3 font-medium text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <div className="scroll-progress" aria-hidden="true" />
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      </body>
    </html>
  );
}
