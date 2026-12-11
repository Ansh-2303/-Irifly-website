import { pageMeta } from "@/lib/meta";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CrmScreen } from "@/components/CrmScreen";
import { Photo } from "@/components/Photo";
import { crmFor, crmIntro, crmModules, crmPlans, crmShown } from "@/lib/content";
import { site } from "@/lib/site";
import { btnPrimary, btnSecondary } from "@/lib/ui";
import { Rule } from "@/components/Rule";

export const metadata = pageMeta({
  title: "Irifly CRM for real estate sales teams",
  description:
    "Leads, site visits, bookings, payment schedules and construction progress in one place, each project's data kept apart. Plans from ₹1,999 a month.",
  path: "/work/irifly-crm/",
});

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;


const appJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Irifly CRM",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: site.crm.home,
  description: "A CRM for real estate sales teams, from first enquiry to final payment.",
  publisher: { "@type": "Organization", name: site.legalName, url: site.url },
  offers: crmPlans.map((p) => ({
    "@type": "Offer",
    name: p.plan,
    price: p.price,
    priceCurrency: "INR",
    url: site.crm.pricing,
    priceSpecification: { "@type": "UnitPriceSpecification", price: p.price, priceCurrency: "INR", unitText: "MONTH" },
  })),
};

export default function IriflyCrmPage() {
  return (
    <>
      {/* ---------- Opening ---------- */}
      <section className="pt-8 md:pt-12" aria-labelledby="crm-title">
        <div className="container-site">
          <Breadcrumbs
            items={[
              { href: "/work/", label: "Work" },
              { href: "/work/irifly-crm/", label: "Irifly CRM" },
            ]}
          />
          <h1 id="crm-title" className="display-tight mt-10 max-w-[18ch] text-4xl md:text-5xl lg:text-6xl">
            Irifly CRM: from first enquiry to final payment
          </h1>
          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:gap-6">
            <p className="max-w-[62ch] text-lg lg:col-span-7">{crmIntro}</p>
            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:items-end lg:justify-end">
              <a href={site.crm.pricing} className={btnPrimary}>
                See plans and start a trial
              </a>
              <a href={site.crm.home} className={btnSecondary}>
                Book a demo
              </a>
            </div>
          </div>
          <p className="mt-6">
            <a href={site.crm.designs} className="link">
              Browse five clickable design concepts for the CRM
            </a>
          </p>
          <Photo
            name="crm-device-dashboard"
            alt="A laptop on a site office table showing the Irifly CRM dashboard, with a safety helmet and drawings beside it and a tower under construction outside"
            sizes="(min-width: 1304px) 1240px, calc(100vw - 4rem)"
            priority
            className="mt-12 lg:mt-16"
          />
          <p className="mt-4 text-xs">The dashboard of a demo company. Names and amounts in these screens are demo data.</p>
        </div>
      </section>

      {/* ---------- Who it is for ---------- */}
      <section aria-labelledby="for-title" className="section-y">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-6">
          <h2 id="for-title" className="display-tight text-3xl md:text-4xl lg:col-span-4">
            Who it is for
          </h2>
          <dl className="grid gap-x-6 sm:grid-cols-2 lg:col-span-8">
            {crmFor.map((f) => (
              <div key={f.who} className="border-t border-line py-6">
                <dt className="font-display text-xl font-semibold text-ink">{f.who}</dt>
                <dd className="mt-2">{f.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------- What it does ---------- */}
      <Rule />
      <section aria-labelledby="does-title" className="section-y">
        <div className="container-site">
          <h2 id="does-title" className="display-tight text-3xl md:text-4xl">
            What it does
          </h2>

          <div className="mt-12 space-y-16 lg:mt-16 lg:space-y-24">
            {crmShown.map((m) => (
              <div key={m.name} className="grid gap-8 lg:grid-cols-12 lg:gap-6">
                <div className="lg:col-span-3">
                  <h3 className="text-2xl">{m.name}</h3>
                  <p className="mt-4">{m.body}</p>
                </div>
                <CrmScreen
                  name={m.screen}
                  sizes="(min-width: 1304px) 920px, (min-width: 1024px) 72vw, calc(100vw - 4rem)"
                  className="lg:col-span-9"
                />
              </div>
            ))}
          </div>

          <dl className="mt-16 grid gap-x-6 border-b border-line sm:grid-cols-2 lg:mt-24 lg:grid-cols-3">
            {crmModules.map((m) => (
              <div key={m.name} className="border-t border-line py-7 lg:pr-6">
                <dt className="font-display text-xl font-semibold text-ink">{m.name}</dt>
                <dd className="mt-3">{m.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------- How it is built ---------- */}
      <section aria-labelledby="built-title" className="on-ink bg-ink text-fog section-y">
        <div className="container-site grid gap-8 lg:grid-cols-12 lg:gap-6">
          <h2 id="built-title" className="display-tight text-3xl text-white md:text-4xl lg:col-span-4">
            How it is built
          </h2>
          <p className="max-w-[62ch] text-lg lg:col-span-7 lg:col-start-6">
            Laravel and PHP 8.4 on the server, React with TypeScript on the screen, MySQL underneath. One installation
            serves many companies, each with several projects, and no company can ever see another&apos;s data. Every
            change runs through automated tests and static analysis, and goes live through an automated deployment
            pipeline.
          </p>
        </div>
      </section>

      {/* ---------- Plans ---------- */}
      <section aria-labelledby="plans-title" className="section-y">
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="plans-title" className="display-tight text-3xl md:text-4xl">
              Plans
            </h2>
            <a href={site.crm.pricing} className="link">
              Current prices on crm.irifly.com
            </a>
          </div>

          <div className="mt-10 hidden md:block">
            <table className="w-full border-b border-line text-left">
              <caption className="sr-only">Irifly CRM plans, prices per month</caption>
              <thead>
                <tr className="text-ink">
                  <th scope="col" className="pb-4 pr-6 font-medium">Plan</th>
                  <th scope="col" className="pb-4 pr-6 font-medium">Price</th>
                  <th scope="col" className="pb-4 pr-6 font-medium">Users</th>
                  <th scope="col" className="pb-4 pr-6 font-medium">Projects</th>
                  <th scope="col" className="pb-4 font-medium">Includes</th>
                </tr>
              </thead>
              <tbody>
                {crmPlans.map((p) => (
                  <tr key={p.plan} className="border-t border-line align-top">
                    <th scope="row" className="py-6 pr-6 font-display text-xl font-semibold text-ink">
                      {p.plan}
                    </th>
                    <td className="tabular whitespace-nowrap py-6 pr-6 text-ink">{inr(p.price)} a month</td>
                    <td className="tabular py-6 pr-6">{p.users}</td>
                    <td className="tabular py-6 pr-6">{p.projects}</td>
                    <td className="max-w-[44ch] py-6">{p.includes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* Phones: one block per plan instead of a table that has to scroll sideways */}
          <ul className="mt-8 border-b border-line md:hidden">
            {crmPlans.map((p) => (
              <li key={p.plan} className="border-t border-line py-6">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-xl">{p.plan}</h3>
                  <p className="tabular text-ink">{inr(p.price)} a month</p>
                </div>
                <p className="mt-2 text-[0.9375rem]">
                  {p.users} users · {p.projects === "Unlimited" ? "Unlimited projects" : `${p.projects} project${p.projects === "1" ? "" : "s"}`}
                </p>
                <p className="mt-3">{p.includes}</p>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-xs">
            Prices exclude GST.
          </p>
        </div>
      </section>

      {/* ---------- Closing call to action (centred) ---------- */}
      <Rule />
      <section aria-labelledby="try-title" className="section-y">
        <div className="container-site text-center">
          <h2 id="try-title" className="display-tight mx-auto max-w-3xl text-4xl md:text-5xl">
            Irifly CRM is live at crm.irifly.com
          </h2>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <a href={site.crm.pricing} className={btnPrimary}>
              See plans and start a trial
            </a>
            <a href={site.crm.home} className={btnSecondary}>
              Book a demo
            </a>
          </div>
          <p className="mt-6">
            Want to see where the design is heading?{" "}
            <a href={site.crm.designs} className="link">
              Try the five clickable design concepts
            </a>
            .
          </p>
          <p className="mt-3">
            Already a customer?{" "}
            <a href={site.crm.login} className="link">
              Sign in
            </a>
          </p>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appJsonLd) }} />
    </>
  );
}
