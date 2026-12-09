import type { Metadata } from "next";

const OG = { url: "/og-image.png", width: 1200, height: 630, alt: "Irifly: we build software that keeps working after launch day." };

// Title, description, canonical URL, Open Graph and Twitter card for one page.
export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: "Irifly Technologies", locale: "en_IN", type: "website", images: [OG] },
    twitter: { card: "summary_large_image", title, description, images: [OG.url] },
  };
}
