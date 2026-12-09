import type { MetadataRoute } from "next";
import { services } from "@/lib/content";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/services/",
    ...services.map((s) => `/services/${s.slug}/`),
    "/work/",
    "/work/irifly-crm/",
    "/tech-stack/",
    "/industries/",
    "/about/",
    "/contact/",
    "/privacy/",
    "/terms/",
  ];
  return paths.map((p) => ({ url: site.url + p }));
}
