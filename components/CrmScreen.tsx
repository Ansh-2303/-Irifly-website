import manifest from "@/lib/images.generated.json";
import { screens, type ScreenName } from "@/lib/screens";

type Entry = { width: number; height: number; widths: number[]; placeholder: boolean };
const images = manifest as Record<string, Entry>;

// Real product screens only. Until a screenshot arrives this renders an empty,
// clearly labelled frame: never a drawn or mocked interface.
export function CrmScreen({
  name,
  sizes,
  className = "",
  style,
}: {
  name: ScreenName;
  sizes: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const img = images[name];
  const alt = screens[name];
  const frame = `overflow-hidden rounded-[var(--radius-media)] ring-1 ring-ink/10 ${className}`;
  if (img && !img.placeholder) {
    const largest = img.widths[img.widths.length - 1];
    return (
      <div className={frame} style={style}>
        <img
          src={`/images/${name}-${largest}.webp`}
          srcSet={img.widths.map((w) => `/images/${name}-${w}.webp ${w}w`).join(", ")}
          sizes={sizes}
          width={img.width}
          height={img.height}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="block h-auto w-full"
        />
      </div>
    );
  }
  return null;
}
