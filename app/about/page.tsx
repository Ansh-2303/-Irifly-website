import { pageMeta } from "@/lib/meta";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactSection } from "@/components/ContactSection";
import { Photo } from "@/components/Photo";
import { WhySection } from "@/components/WhySection";
import { BrandSection } from "@/components/BrandSection";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "About: a small team that builds carefully",
  description:
    "IriFly Technologies is a software studio in Vadodara. We build for clients in India and abroad, and we build and run Irifly CRM.",
  path: "/about/",
});

export default function AboutPage() {
  return (
    <>
      <section className="pt-8 md:pt-12" aria-labelledby="about-title">
        <div className="container-site">
          <Breadcrumbs items={[{ href: "/about/", label: "About" }]} />
          <h1 id="about-title" className="display-tight mt-10 max-w-[16ch] text-4xl md:text-5xl lg:text-6xl">
            A small team that builds carefully
          </h1>
          <div className="mt-8 grid lg:grid-cols-12 lg:gap-6">
            <p className="max-w-[62ch] text-lg lg:col-span-7">
              Irifly started in {site.founded} in {site.city}. We work across design, engineering and support. We build for clients in
              India and abroad, and we build and run Irifly CRM.
            </p>
          </div>
          <Photo
            name="about-studio"
            alt="A small software studio early in the morning, desks empty, low sun striping the floor through the blinds"
            sizes="(min-width: 1304px) 1240px, calc(100vw - 4rem)"
            priority
            className="mt-12 lg:mt-16"
          />
        </div>
      </section>

      <WhySection />

      <BrandSection />

      <ContactSection />
    </>
  );
}
