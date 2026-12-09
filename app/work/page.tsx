import { pageMeta } from "@/lib/meta";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactSection } from "@/components/ContactSection";
import { Photo } from "@/components/Photo";

export const metadata = pageMeta({
  title: "Work: Irifly CRM and client projects",
  description:
    "Irifly CRM, the real estate sales CRM we build, host and improve every week, and the client projects we can name.",
  path: "/work/",
});

export default function WorkPage() {
  return (
    <>
      <section className="pt-8 md:pt-12" aria-labelledby="work-title">
        <div className="container-site">
          <Breadcrumbs items={[{ href: "/work/", label: "Work" }]} />
          <h1 id="work-title" className="display-tight mt-10 text-4xl md:text-5xl lg:text-6xl">
            Work
          </h1>
        </div>
      </section>

      <section aria-labelledby="crm-feature" className="pt-12 lg:pt-16">
        <div className="container-site">
          <Link href="/work/irifly-crm/" className="group block">
            <Photo
              name="crm-device-dashboard"
              alt="A laptop on a site office table showing the Irifly CRM dashboard"
              sizes="(min-width: 1304px) 1240px, calc(100vw - 4rem)"
              priority
            />
            <div className="mt-8 grid gap-4 lg:grid-cols-12 lg:gap-6">
              <h2 id="crm-feature" className="display-tight text-3xl group-hover:text-blue md:text-4xl lg:col-span-5">
                Irifly CRM, our own product
              </h2>
              <p className="max-w-[60ch] text-lg lg:col-span-6 lg:col-start-7">
                A CRM for real estate sales teams that follows every buyer from the first enquiry to the last
                instalment. We built it, we host it, and we ship improvements to it every week.
              </p>
            </div>
          </Link>
        </div>
      </section>


      <ContactSection />
    </>
  );
}
