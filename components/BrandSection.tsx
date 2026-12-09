import { ShoalCanvas } from "./ShoalCanvas";
import { site } from "@/lib/site";

// "Many fish, one bird": the brand moment. The logo rebuilt live from a school of fish.
export function BrandSection() {
  return (
    <section aria-labelledby="brand-title" className="on-ink brand-section relative overflow-hidden bg-ink text-fog">
      <div className="brand-aurora" aria-hidden="true" />
      <div className="container-site relative grid items-center gap-10 py-20 lg:grid-cols-12 lg:gap-6 lg:py-28">
        <div className="lg:col-span-5">
          <p className="reveal font-display text-sm font-semibold uppercase tracking-[0.18em] text-sky">The Irifly mark</p>
          <h2 id="brand-title" className="display-tight mt-4 text-4xl text-white md:text-5xl">
            Many fish. One bird.
          </h2>
          <p className="reveal mt-6 max-w-[46ch] text-lg">
            Our logo is a school of fish that turns into a bird in flight. It is how we think about software: many small,
            well-made parts moving as one, so the whole thing can go further than any part could alone.
          </p>
          <p className="reveal mt-8 font-display text-2xl font-semibold text-white">{site.tagline}.</p>
          <p className="mt-8 hidden text-xs text-fog/80 md:block">Move your pointer through the school, or press Scatter.</p>
        </div>
        <ShoalCanvas className="aspect-[6/5] w-full lg:col-span-7" />
      </div>
    </section>
  );
}
