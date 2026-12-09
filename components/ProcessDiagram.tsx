"use client";

import { useEffect, useRef, useState } from "react";
import { processSteps } from "@/lib/content";

// "How a project runs": one line from the first call to after launch, with a fish from the
// Irifly logo swimming along it as you scroll. Every step it reaches lights up. At Launch
// the fish takes flight as the Irifly bird and carries on past the last step: the work keeps
// going after launch day. Point at any step and the fish swims straight to it.
// Desktop: horizontal. Phones: vertical. The list stays a plain <ol> for screen readers.
// Reduced motion: the same states, without the gliding.

const LAUNCH = processSteps.length - 2; // index of "Launch."
const FISH = "M2 8c6-6 18-7 28-2l8-4-3 6 3 6-8-4C20 15 8 14 2 8z";

export function ProcessDiagram() {
  const listRef = useRef<HTMLOListElement>(null);
  const [scrollPos, setScrollPos] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  const [nodes, setNodes] = useState<{ x: number; y: number }[]>([]);
  const pos = hover ?? scrollPos;

  // where each node sits, relative to the list (changes with layout)
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const measure = () => {
      const base = list.getBoundingClientRect();
      setNodes(
        [...list.querySelectorAll<HTMLElement>(".process-node")].map((n) => {
          const r = n.getBoundingClientRect();
          return { x: r.left + r.width / 2 - base.left, y: r.top + r.height / 2 - base.top };
        }),
      );
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(list);
    return () => ro.disconnect();
  }, []);

  // scroll position -> how far along the line the fish is (0 .. number of steps - 1)
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = list.getBoundingClientRect();
      const vh = window.innerHeight;
      const wide = window.matchMedia("(min-width: 64rem)").matches;
      // desktop: travel while the row crosses the lower half of the screen;
      // phones: follow the list as it scrolls past the middle of the screen
      const t = wide ? (vh * 0.85 - r.top) / (vh * 0.5) : (vh * 0.55 - r.top) / r.height;
      const p = Math.max(0, Math.min(1, t)) * (processSteps.length - 1);
      setScrollPos(Math.round(p * 100) / 100);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // fish position, between the two nodes it is passing
  let fx = 0, fy = 0, x0 = 0, y0 = 0;
  if (nodes.length === processSteps.length) {
    x0 = nodes[0].x;
    y0 = nodes[0].y;
    const i = Math.min(Math.floor(pos), nodes.length - 2);
    const f = pos - i;
    fx = nodes[i].x + (nodes[i + 1].x - nodes[i].x) * f;
    fy = nodes[i].y + (nodes[i + 1].y - nodes[i].y) * f;
  }
  // 0 = fish, 1 = bird: it changes over the last half of the way to Launch
  const flight = Math.max(0, Math.min(1, (pos - (LAUNCH - 0.5)) / 0.5));
  const active = Math.round(pos);

  return (
    <ol
      ref={listRef}
      className={`process relative grid gap-y-10 pl-10 lg:grid-cols-6 lg:gap-x-6 lg:pl-0 lg:pt-14 ${hover !== null ? "is-pointing" : ""}`}
      style={{
        ["--fx" as string]: `${fx}px`,
        ["--fy" as string]: `${fy}px`,
        ["--x0" as string]: `${x0}px`,
        ["--y0" as string]: `${y0}px`,
        ["--fw" as string]: `${Math.max(0, fx - x0)}px`,
        ["--fh" as string]: `${Math.max(0, fy - y0)}px`,
        ["--flight" as string]: flight,
      }}
      onMouseLeave={() => setHover(null)}
    >
      {/* the line: grey track, filled behind the fish, teal and running on after launch */}
      <span aria-hidden="true" className="process-line process-line--before" />
      <span aria-hidden="true" className="process-line process-line--after" />
      <span aria-hidden="true" className="process-fill" />

      {nodes.length > 0 && (
        <span aria-hidden="true" className="process-swimmer">
          <svg viewBox="0 0 40 16" className="process-fish">
            <path d={FISH} fill="currentColor" />
          </svg>
          <img src="/images/logo-mark.webp" alt="" width={153} height={132} className="process-bird" />
        </span>
      )}

      {processSteps.map((s, i) => {
        const after = i > LAUNCH;
        const isLaunch = i === LAUNCH;
        const reached = pos >= i - 0.05;
        return (
          <li
            key={s.name}
            className={`process-step relative ${i >= LAUNCH ? "process-step--teal" : ""} ${reached ? "is-reached" : ""} ${active === i ? "is-active" : ""}`}
            onMouseEnter={() => setHover(i)}
          >
            <span
              aria-hidden="true"
              className={`process-node ${isLaunch ? "process-node--launch" : ""} ${after ? "process-node--after" : ""}`}
            />
            <span className="process-no tabular font-display" aria-hidden="true">
              0{i + 1}
            </span>
            <h3 className="process-name mt-2 text-xl">{s.name}</h3>
            <p className="mt-2 text-[0.9375rem] leading-relaxed">{s.body}</p>
          </li>
        );
      })}
    </ol>
  );
}
