// Shared button styles, so every call to action on the site looks the same.
const base =
  "inline-flex h-13 items-center justify-center rounded-[var(--radius-control)] px-7 font-medium transition-[color,background-color,border-color,transform] duration-150 active:translate-y-px";
export const btnPrimary = `${base} btn-sheen bg-blue text-white hover:bg-blue-deep`;
export const btnSecondary = `${base} border border-field text-ink hover:border-ink`;
export const btnSecondaryOnInk = `${base} border border-white/30 text-white hover:border-white`;
