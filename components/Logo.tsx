import { site } from "@/lib/site";

// The Irifly bird, unchanged from the supplied file (background removed).
// Its deep navy disappears on Ink, so on dark sections it sits on a white tile.
export function Logo({ onInk = false }: { onInk?: boolean }) {
  const mark = (
    <img src="/images/logo-mark.webp" alt="" width={153} height={132} className="block h-10 w-auto" decoding="async" />
  );
  return (
    <span className="inline-flex items-center gap-3">
      {onInk ? <span className="rounded-[var(--radius-control)] bg-paper p-1.5">{mark}</span> : mark}
      <span aria-hidden="true" className={`font-display text-[1.375rem] font-bold display-tight ${onInk ? "text-white" : "text-ink"}`}>
        Irifly
      </span>
      <span className="sr-only">{site.legalName}, home</span>
    </span>
  );
}
