import { techSummary } from "@/lib/content";
import { findIcon } from "./TechLogo";
import { MotionToggle } from "./MotionToggle";

// The tech stack as a tilted "poster wall": seven columns, one per category, each an endless
// vertical loop of slim pills (logo + name). Neighbouring columns run in opposite directions.
// Hovering a column holds it; the Pause button holds them all (WCAG 2.2.2).
// Phones: the columns sit flat and scroll sideways. Reduced motion: still lists.

// Tools Simple Icons lists under another name. Anything without an official mark gets a
// clean text-only pill rather than a redrawn logo.
const iconAlias: Record<string, string> = {
  "React Native": "React",
  SwiftUI: "Swift",
  Java: "OpenJDK",
  "Python data tools": "Python",
};

function luminance(hex: string) {
  const n = parseInt(hex, 16);
  return (0.2126 * ((n >> 16) & 255) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255)) / 255;
}

// Categories shown on the wall (the Tech Stack page still lists everything).
const HIDDEN = new Set(["Payments and messaging", "Testing and quality", "Cloud and DevOps"]);
const wall = techSummary.filter(([cat]) => !HIDDEN.has(cat));

export function TechColumns() {
  return (
    <div className="tech-cols" data-paused="false">
      <div className="mb-4 flex justify-end">
        <MotionToggle />
      </div>
      <div className="tech-wall">
        <div className="tech-wall-inner">
          {wall.map(([cat, list], c) => {
            const items = list.split(", ");
            const pill = (name: string, key: string) => {
              const icon = findIcon(iconAlias[name] ?? name);
              // very light brand colours (white, pale yellow) would vanish on a white pill
              const fill = icon && luminance(icon.hex) < 0.82 ? `#${icon.hex}` : "var(--color-ink)";
              return (
                <li key={key} className={`tech-pill ${icon ? "" : "tech-pill--text"}`} style={{ ["--brand" as string]: fill }}>
                  {icon && (
                    <svg viewBox="0 0 24 24" aria-hidden="true" className="tech-pill-logo">
                      <path d={icon.path} />
                    </svg>
                  )}
                  <span>{name}</span>
                </li>
              );
            };
            return (
              <div key={cat} className="tech-col">
                <h3 className="tech-col-label">{cat}</h3>
                <div className="tech-col-window">
                  <div
                    className={`tech-col-track ${c % 2 ? "tech-col-track--down" : ""}`}
                    style={{ ["--dur" as string]: `${items.length * 2.4 + (c % 3) * 2}s` }}
                  >
                    <ul className="tech-col-list">{items.map((n) => pill(n, n))}</ul>
                    <ul className="tech-col-list tech-col-copy" aria-hidden="true">
                      {items.map((n) => pill(n, `${n}-copy`))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
