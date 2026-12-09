import * as icons from "simple-icons";

// Official marks from Simple Icons. Brands that Simple Icons does not carry
// (removed at the owner's request, or never added) get no logo rather than a redrawn one.
const titleFor: Record<string, string> = {
  "Vue": "Vue.js",
  "CSS3": "CSS",
  "Google Cloud": "Google Cloud",
  "Nginx": "NGINX",
  "WhatsApp Business API": "WhatsApp",
  "Lottie": "LottieFiles",
};

type Icon = { title: string; hex: string; path: string };
const byTitle = new Map<string, Icon>(
  Object.values(icons as unknown as Record<string, Icon>)
    .filter((i) => i && typeof i === "object" && "title" in i)
    .map((i) => [i.title.toLowerCase(), i]),
);

export function findIcon(name: string): Icon | undefined {
  return byTitle.get((titleFor[name] ?? name).toLowerCase());
}

export function TechItem({ name }: { name: string }) {
  const icon = findIcon(name);
  return (
    <li
      className="group flex items-center gap-3 py-2.5"
      style={icon ? ({ "--brand": `#${icon.hex}` } as React.CSSProperties) : undefined}
    >
      <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center" aria-hidden="true">
        {icon && (
          <svg viewBox="0 0 24 24" className="h-5 w-5 fill-ink/60 transition-colors duration-150 group-hover:fill-[var(--brand)]">
            <path d={icon.path} />
          </svg>
        )}
      </span>
      <span className="text-ink">{name}</span>
    </li>
  );
}
