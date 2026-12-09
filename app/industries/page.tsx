import { pageMeta } from "@/lib/meta";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactSection } from "@/components/ContactSection";
import { Photo, imageSet } from "@/components/Photo";
import { industries, industryImages } from "@/lib/content";

export const metadata = pageMeta({
  title: "Industries we build software for",
  description:
    "Real estate is where we know the work best, because Irifly CRM lives there. What we build for retail, healthcare, education, manufacturing and more.",
  path: "/industries/",
});

export default function IndustriesPage() {
  return (
    <>
      <section className="pt-8 md:pt-12" aria-labelledby="ind-title">
        <div className="container-site">
          <Breadcrumbs items={[{ href: "/industries/", label: "Industries" }]} />
          <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-6">
            <h1 id="ind-title" className="display-tight text-4xl md:text-5xl lg:col-span-8 lg:text-6xl">
              Where we have built
            </h1>
            <p className="max-w-[60ch] text-lg lg:col-span-7">
              Real estate is where we know the work best, because our own product lives there. The rest is where our
              clients come from.
            </p>
          </div>
        </div>
      </section>

      <section aria-label="Industries" className="section-y">
        <ol className="container-site border-b border-line">
          {industries.map(([name, what], i) => {
            const hasPhoto = !imageSet(industryImages[name].image).placeholder;
            return (
              <li key={name} className="grid gap-6 border-t border-line py-10 md:grid-cols-12 md:gap-6 lg:py-12">
                {hasPhoto ? (
                  <div className="md:col-span-5 lg:col-span-4">
                    <Photo
                      name={industryImages[name].image}
                      alt={industryImages[name].alt}
                      sizes="(min-width: 1024px) 400px, (min-width: 768px) 40vw, calc(100vw - 4rem)"
                      priority={i === 0}
                    />
                  </div>
                ) : (
                  <h2 className="text-2xl md:col-span-5 md:text-3xl lg:col-span-4">{name}</h2>
                )}
                <div className="md:col-span-6 md:col-start-7 lg:col-span-6 lg:col-start-6">
                  {hasPhoto && <h2 className="text-3xl md:text-4xl">{name}</h2>}
                  <p className={hasPhoto ? "mt-4 text-lg" : "text-lg"}>{what}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      <ContactSection />
    </>
  );
}
