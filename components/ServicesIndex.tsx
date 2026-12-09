"use client";

import Link from "next/link";
import { useState } from "react";
import { services } from "@/lib/content";
import { Photo } from "./Photo";
import manifest from "@/lib/images.generated.json";

const firstReal = Math.max(0, services.findIndex((s) => !(manifest as Record<string, { placeholder: boolean }>)[s.image]?.placeholder));

// The services index: one ruled row per service, the whole row a link.
// Hover or keyboard focus swaps the picture in one fixed slot on the right.
export function ServicesIndex() {
  const [active, setActive] = useState(firstReal);

  return (
    <div className="grid gap-y-10 lg:grid-cols-12 lg:gap-x-6">
      <ol className="services-index border-b border-line lg:col-span-8">
        {services.map((s, i) => (
          <li key={s.slug} className="services-row relative border-t border-line">
            <Link
              href={`/services/${s.slug}/`}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="group grid grid-cols-[3rem_1fr] gap-x-4 gap-y-2 py-7 focus-visible:outline-offset-[-2px] sm:grid-cols-[4rem_1fr] md:grid-cols-[4rem_minmax(0,5fr)_minmax(0,6fr)] md:gap-x-6 md:py-8"
            >
              <span
                className={`tabular pt-1.5 font-display text-base transition-colors duration-150 ${active === i ? "lg:text-blue" : "text-slate"} group-hover:text-blue`}
                aria-hidden="true"
              >
                {s.no}
              </span>
              <span className="font-display text-xl font-semibold text-ink transition-[color,transform] duration-200 ease-out group-hover:translate-x-1.5 group-hover:text-blue group-focus-visible:translate-x-1.5 md:text-2xl">
                {s.name}
              </span>
              <span className="col-start-2 md:col-start-3 md:row-start-1">
                <span className="block text-slate">{s.line}</span>
                <span className="mt-2 block text-xs text-slate">{s.tech}</span>
              </span>
            </Link>
          </li>
        ))}
      </ol>

      <div className="hidden lg:col-span-4 lg:block" aria-hidden="true">
        <div className="sticky top-8 aspect-[4/3]">
          {services.map((s, i) => (
            <div
              key={s.slug}
              className="absolute inset-0 transition-opacity duration-200 ease-out"
              style={{ opacity: active === i ? 1 : 0 }}
            >
              <Photo name={s.image} alt="" sizes="(min-width: 1304px) 400px, 31vw" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
