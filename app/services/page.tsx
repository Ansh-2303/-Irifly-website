import { pageMeta } from "@/lib/meta";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactSection } from "@/components/ContactSection";
import { Photo } from "@/components/Photo";
import { serviceDetails, services } from "@/lib/content";

export const metadata = pageMeta({
  title: "Web, mobile and custom software services",
  description:
    "Eight things we build in Vadodara for clients in India and abroad: web and mobile apps, custom software, e-commerce, design, integration and support.",
  path: "/services/",
});

export default function ServicesPage() {
  return (
    <>
      <section className="pt-8 md:pt-12" aria-labelledby="services-title">
        <div className="container-site">
          <Breadcrumbs items={[{ href: "/services/", label: "Services" }]} />
          <h1 id="services-title" className="display-tight mt-10 text-4xl md:text-5xl lg:text-6xl">
            What we build
          </h1>
        </div>
      </section>

      <section aria-label="All services" className="pt-14 pb-20 lg:pt-20 lg:pb-32">
        <div className="container-site">
          <ol className="border-b border-line">
            {services.map((s, i) => (
              <li key={s.slug} className="grid gap-6 border-t border-line py-10 md:grid-cols-12 lg:py-14">
                <div className="md:col-span-5 lg:col-span-4">
                  <span className="tabular font-display text-slate" aria-hidden="true">
                    {s.no}
                  </span>
                  <h2 className="mt-3 text-2xl md:text-3xl">
                    <Link href={`/services/${s.slug}/`} className="underline-offset-[0.15em] hover:text-blue hover:underline">
                      {s.name}
                    </Link>
                  </h2>
                </div>
                <div className="md:col-span-7 lg:col-span-5">
                  <p className="text-lg">{serviceDetails[s.slug].intro}</p>
                  <p className="mt-4 text-xs">{s.tech}</p>
                </div>
                <div className="hidden lg:col-span-3 lg:block">
                  <Photo name={s.image} alt="" sizes="300px" priority={i === 0} />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
