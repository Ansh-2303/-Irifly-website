import Link from "next/link";
import { ContactSection } from "@/components/ContactSection";
import { CrmScreen } from "@/components/CrmScreen";
import { Photo, imageSet } from "@/components/Photo";
import { ServicesIndex } from "@/components/ServicesIndex";
import { ProcessDiagram } from "@/components/ProcessDiagram";
import { ShoalMotif } from "@/components/ShoalMotif";
import { HeroVideo } from "@/components/HeroVideo";
import { BrandSection } from "@/components/BrandSection";
import { WhySection } from "@/components/WhySection";
import { crmFacts, industries, techSummary } from "@/lib/content";
import { site } from "@/lib/site";
import { btnPrimary, btnSecondary, btnSecondaryOnInk } from "@/lib/ui";
import { Rule } from "@/components/Rule";
import { TechColumns } from "@/components/TechColumns";


const heroWide = imageSet("hero-workspace");
const heroSquare = imageSet("hero-workspace-square");

export default function Home() {
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section aria-labelledby="hero-title" className="pt-8 md:pt-12 lg:pt-14">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-6">
          <div className="lg:col-span-7">
            <h1
              id="hero-title"
              className="hero-title display-tight max-w-[16ch] font-bold text-[clamp(2.5rem,1rem+4.2vw,4.5rem)] leading-[1.04]"
            >
              <span className="hero-line"><span>We build software</span></span>{" "}
              <span className="hero-line hero-line--mark"><span>that <span className="hero-mark">keeps working<svg aria-hidden="true" viewBox="0 0 300 12" preserveAspectRatio="none"><path pathLength={1} d="M3 8.5C55 4 105 3.5 160 6.5S255 9.5 297 4.5" /></svg></span></span></span>{" "}
              <span className="hero-line"><span>after launch day.</span></span>
            </h1>

            <div className="hero-after mt-8 max-w-[36rem]">
              <p className="text-lg text-slate">
                Irifly is a software studio in {site.city}, India. We design and build web apps, mobile apps and
                business systems, and we run our own product, Irifly CRM, for sales teams every day. That second part
                changed how we build for everyone else.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/contact/" className={btnPrimary}>
                  Tell us what you&apos;re building
                </Link>
                <Link href="/#crm" className={btnSecondary}>
                  See Irifly CRM
                </Link>
              </div>
            </div>
          </div>

          {/* Landscape on phones and tablets, a square crop beside the headline on desktop */}
          <div className="hero-photo relative overflow-hidden rounded-[var(--radius-media)] bg-line lg:col-span-5">
            <picture>
              <source media="(min-width: 1024px)" srcSet={heroSquare.srcSet} sizes="(min-width: 1304px) 500px, 40vw" />
              <img
                src={heroWide.src}
                srcSet={heroWide.srcSet}
                sizes="calc(100vw - 4rem)"
                width={heroWide.width}
                height={heroWide.height}
                alt="A developer seen from behind at a desk in the early evening, code on the monitor, city lights through the window"
                fetchPriority="high"
                className="block aspect-[16/9] h-auto w-full object-cover lg:aspect-square"
              />
            </picture>
            <HeroVideo />
          </div>
        </div>
      </section>

      {/* ---------- Short intro, with the logo motif ---------- */}
      <section aria-label="How we work" className="section-y">
        <div className="container-site grid gap-x-6 gap-y-10 lg:grid-cols-12">
          <p className="display-tight font-display text-2xl font-semibold text-ink md:text-4xl lg:col-span-10">
            Most software trouble starts after the handover.
          </p>
          <ShoalMotif className="w-56 sm:w-72 lg:col-span-4 lg:row-start-2 lg:w-full lg:max-w-[23rem]" />
          <p className="max-w-[62ch] text-lg lg:col-span-7 lg:col-start-6 lg:row-start-2 lg:mt-2">
            The report nobody can export. The app that slows down at five thousand users. The developer who stopped
            answering. We have lived that from the other side, with our own product and our own customers on the phone,
            so we write the unglamorous parts properly, document what we hand over, and stay reachable.
          </p>
        </div>
      </section>

      {/* ---------- Services index ---------- */}
      <section aria-labelledby="services-title" className="pb-20 lg:pb-32">
        <div className="container-site">
          <div className="mb-10 flex items-end justify-between gap-6 lg:mb-14">
            <h2 id="services-title" className="display-tight text-3xl md:text-4xl">
              What we build
            </h2>
            <Link href="/services/" className="link hidden shrink-0 sm:inline">
              All eight services
            </Link>
          </div>
          <ServicesIndex />
        </div>
      </section>

      {/* ---------- Irifly CRM: the one dark section ---------- */}
      <section id="crm" aria-labelledby="crm-title" className="on-ink section-y bg-ink text-fog">
        <div className="container-site">
          <div className="grid gap-6 lg:grid-cols-12">
            <h2 id="crm-title" className="display-tight text-4xl text-white md:text-5xl lg:col-span-11">
              Irifly CRM, our own product
            </h2>
            <p className="max-w-[62ch] text-lg lg:col-span-7">
              A CRM for real estate sales teams that follows every buyer from the first enquiry to the last instalment.
              Leads, site visits, follow-ups, bookings, payment schedules and construction progress sit in one place, and
              each project&apos;s numbers stay separate. We built it, we host it, and we ship improvements to it every
              week.
            </p>
          </div>

          <div className="mt-14 grid gap-14 lg:mt-20 lg:grid-cols-12 lg:gap-6">
            {/* Three real screens from the demo account, stepped like sheets on a desk */}
            <div className="sm:hidden">
              <CrmScreen name="crm-dashboard" sizes="calc(100vw - 4rem)" />
            </div>
            <div className="crm-fan relative hidden sm:block lg:col-span-8 lg:-ml-2" style={{ aspectRatio: "1000 / 664" }}>
              <CrmScreen name="crm-dashboard" sizes="(min-width: 1024px) 660px, 80vw" className="absolute left-0 top-0 w-[80%]" />
              <CrmScreen name="crm-leads-board" sizes="(min-width: 1024px) 660px, 80vw" className="absolute left-[10%] top-[22.6%] w-[80%]" />
              <CrmScreen name="crm-properties" sizes="(min-width: 1024px) 660px, 80vw" className="absolute left-[20%] top-[45.2%] w-[80%]" />
            </div>

            <div className="flex flex-col lg:col-span-4 lg:col-start-9">
              <ol className="reveal-rows border-b border-white/10">
                {crmFacts.map((fact, i) => (
                  <li key={fact} className="grid grid-cols-[2.5rem_1fr] border-t border-white/10 py-6">
                    <span className="tabular font-display text-sky" aria-hidden="true">
                      0{i + 1}
                    </span>
                    <span className="text-lg text-white">{fact}</span>
                  </li>
                ))}
              </ol>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <Link href="/work/irifly-crm/" className={btnPrimary}>
                  See what it does
                </Link>
                <a href={site.crm.pricing} className={btnSecondaryOnInk}>
                  See plans
                </a>
              </div>
              <p className="mt-5">
                Plans from ₹1,999 a month.
              </p>
              <a href={site.crm.designs} className="group mt-8 inline-flex items-center gap-2 font-medium text-sky underline-offset-4 hover:underline">
                Browse five clickable CRM design concepts
                <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">→</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <WhySection />

      <Rule />
      {/* ---------- Tech stack summary ---------- */}
      <section aria-labelledby="tech-title" className="section-y">
        <div className="container-site">
          <div className="grid gap-6 lg:grid-cols-12">
            <h2 id="tech-title" className="display-tight text-3xl md:text-4xl lg:col-span-8">
              Whatever you already run, we can work in it.
            </h2>
            <p className="max-w-[60ch] text-lg lg:col-span-6">
              We pick tools for the job and for the team that will maintain them after us, not for fashion. These are
              the ones we use in production.
            </p>
          </div>
          <div className="mt-12 lg:mt-16">
            <TechColumns />
          </div>
          <p className="mt-10">
            <Link href="/tech-stack/" className="link">
              When we reach for each one
            </Link>
          </p>
        </div>
      </section>

      <Rule />
      {/* ---------- Industries ---------- */}
      <section aria-labelledby="industries-title" className="section-y">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5">
            <h2 id="industries-title" className="display-tight text-3xl md:text-4xl">
              Where we have built
            </h2>
            <p className="mt-6 max-w-[48ch] text-lg">
              Real estate is where we know the work best, because our own product lives there. The rest is where our
              clients come from.
            </p>
            <Photo
              name="industry-real-estate"
              alt="A glass residential tower under construction above a city skyline, two tower cranes beside it"
              sizes="(min-width: 1024px) 500px, calc(100vw - 4rem)"
              className="mt-10"
            />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <table className="w-full border-b border-line text-left">
              <caption className="sr-only">Industries and what we build in each</caption>
              <thead className="sr-only">
                <tr>
                  <th scope="col">Industry</th>
                  <th scope="col">What we build there</th>
                </tr>
              </thead>
              <tbody className="reveal-rows">
                {industries.map(([name, what], i) => (
                  <tr key={name} className="flex flex-col border-t border-line py-5 align-top sm:table-row sm:py-0">
                    <th
                      scope="row"
                      className={`pr-6 font-display sm:py-5 font-semibold text-ink ${i === 0 ? "text-xl md:text-2xl" : "text-lg"}`}
                    >
                      {name}
                    </th>
                    <td className="mt-1 sm:mt-0 sm:w-1/2 sm:py-5">{what}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-5 text-xs">
            </p>
          </div>
        </div>
      </section>

      <Rule />
      {/* ---------- Process, drawn as a line that keeps going after launch ---------- */}
      <section id="process" aria-labelledby="process-title" className="section-y overflow-x-clip">
        <div className="container-site">
          <h2 id="process-title" className="display-tight text-3xl md:text-4xl">
            How a project runs
          </h2>
          <div className="mt-12 lg:mt-16">
            <ProcessDiagram />
          </div>
        </div>
      </section>

      <BrandSection />
      <ContactSection />
    </>
  );
}
