import Link from "next/link";
import { site } from "@/lib/site";

type Crumb = { href: string; label: string };

// Visible trail plus BreadcrumbList structured data. The last crumb is the current page.
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all = [{ href: "/", label: "Home" }, ...items];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: site.url + c.href })),
  };
  return (
    <nav aria-label="Breadcrumb" className="text-[0.9375rem]">
      <ol className="flex flex-wrap items-center gap-x-2">
        {all.map((c, i) => {
          const last = i === all.length - 1;
          return (
            <li key={c.href} className="flex items-center gap-x-2">
              {last ? (
                <span aria-current="page" className="text-slate">{c.label}</span>
              ) : (
                <>
                  <Link href={c.href} className="text-ink underline-offset-4 hover:text-blue hover:underline">
                    {c.label}
                  </Link>
                  <span aria-hidden="true" className="text-field">/</span>
                </>
              )}
            </li>
          );
        })}
      </ol>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </nav>
  );
}
