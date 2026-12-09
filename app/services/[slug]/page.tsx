import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMeta } from "@/lib/meta";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactSection } from "@/components/ContactSection";
import { Photo } from "@/components/Photo";
import { serviceDetails, services } from "@/lib/content";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) return {};
  return pageMeta({ title: `${s.name} in Vadodara`, description: s.line, path: `/services/${s.slug}/` });
}

export default async function ServicePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const index = services.findIndex((x) => x.slug === slug);
  if (index < 0) notFound();
  const s = services[index];
  const d = serviceDetails[slug];
  const next = services[(index + 1) % services.length];

  return (
    <>
      <section className="pt-8 md:pt-12" aria-labelledby="service-title">
        <div className="container-site">
          <Breadcrumbs
            items={[
              { href: "/services/", label: "Services" },
              { href: `/services/${s.slug}/`, label: s.name },
            ]}
          />
          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-6">
            <div className="lg:col-span-7">
              <p className="tabular font-display text-lg text-slate" aria-hidden="true">
                {s.no}
              </p>
              <h1 id="service-title" className="display-tight mt-3 text-4xl md:text-5xl lg:text-6xl">
                {s.name}
              </h1>
              <p className="mt-8 max-w-[60ch] text-lg">{d.intro}</p>
            </div>
            <div className="lg:col-span-4 lg:col-start-9 lg:pt-10">
              <Photo name={s.image} alt={s.alt} sizes="(min-width: 1024px) 400px, calc(100vw - 4rem)" priority />
            </div>
          </div>
        </div>
      </section>

      <section aria-label={`${s.name} in detail`} className="section-y">
        <div className="container-site grid gap-12 md:grid-cols-12 md:gap-6">
          <div className="md:col-span-6 lg:col-span-5">
            <h2 className="text-2xl">{d.listLabel}</h2>
            <ul className="mt-6 border-b border-line">
              {d.items.map((item) => (
                <li key={item} className="border-t border-line py-4 text-lg text-ink">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <dl className="md:col-span-5 md:col-start-8 lg:col-span-4 lg:col-start-8">
            <div>
              <dt className="font-display text-2xl font-semibold text-ink">Technologies</dt>
              <dd className="mt-6 border-t border-line pt-4 text-lg">{s.tech}</dd>
            </div>
          </dl>
        </div>
      </section>

      <ContactSection service={s.name} />

      <nav aria-label="Next service" className="border-t border-line">
        <div className="container-site py-10">
          <Link href={`/services/${next.slug}/`} className="group inline-flex flex-col">
            <span className="text-slate">Next service</span>
            <span className="mt-1 font-display text-2xl font-semibold text-ink group-hover:text-blue md:text-3xl">
              {next.no} {next.name}
            </span>
          </Link>
        </div>
      </nav>
    </>
  );
}
