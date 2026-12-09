import { pageMeta } from "@/lib/meta";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactSection } from "@/components/ContactSection";
import { TechItem } from "@/components/TechLogo";
import { techSummary, techWhen } from "@/lib/content";

export const metadata = pageMeta({
  title: "Tech stack: what we use and when",
  description:
    "Laravel, Next.js, React Native, PostgreSQL, AWS, Razorpay and more, by category, with when we choose each one.",
  path: "/tech-stack/",
});

// "OpenAI and Anthropic APIs" stays one item; everything else is a comma list.
const split = (list: string) => list.split(", ");

export default function TechStackPage() {
  return (
    <>
      <section className="pt-8 md:pt-12" aria-labelledby="tech-title">
        <div className="container-site">
          <Breadcrumbs items={[{ href: "/tech-stack/", label: "Tech Stack" }]} />
          <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-6">
            <h1 id="tech-title" className="display-tight text-4xl md:text-5xl lg:col-span-9 lg:text-6xl">
              Whatever you already run, we can work in it.
            </h1>
            <p className="max-w-[60ch] text-lg lg:col-span-7">
              We pick tools for the job and for the team that will maintain them after us, not for fashion. These are
              the ones we use in production.
            </p>
          </div>
        </div>
      </section>

      <section aria-label="Technologies by category" className="section-y">
        <div className="container-site border-b border-line">
          {techSummary.map(([cat, list]) => (
            <div key={cat} className="grid gap-6 border-t border-line py-10 lg:grid-cols-12 lg:gap-6 lg:py-12">
              <div className="lg:col-span-4">
                <h2 className="text-2xl">{cat}</h2>
                <p className="mt-3 max-w-[40ch]">{techWhen[cat]}</p>
              </div>
              <ul className="grid grid-cols-2 gap-x-6 sm:grid-cols-3 lg:col-span-7 lg:col-start-6">
                {split(list).map((name) => (
                  <TechItem key={name} name={name} />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <ContactSection />
    </>
  );
}
