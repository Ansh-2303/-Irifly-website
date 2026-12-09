import { why } from "@/lib/content";

// "Why teams pick us": on the home and About pages.
export function WhySection() {
  return (
      <section aria-labelledby="why-title" className="section-y">
      <div className="container-site">
        <h2 id="why-title" className="display-tight text-3xl md:text-4xl">
          Why teams pick us
        </h2>
        <div className="reveal-rows mt-12 grid gap-x-6 md:grid-cols-2 lg:mt-16">
          {why.map((w, i) => (
            <div key={w.lead} className="grid grid-cols-[3rem_1fr] border-t border-line py-8 md:pr-10 lg:py-10">
              <span className="tabular pt-1 font-display text-slate" aria-hidden="true">
                0{i + 1}
              </span>
              <div>
                <h3 className="text-xl md:text-2xl">{w.lead}</h3>
                <p className="mt-3 max-w-[48ch]">
                  {w.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
