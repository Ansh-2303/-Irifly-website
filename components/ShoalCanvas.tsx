"use client";

import { useEffect, useRef, useState } from "react";
import shoal from "@/lib/shoal-points.json";

// The Irifly mark as a live shoal: about 1,800 small fish, sampled from the logo
// (scripts/shoal-points.mjs), swim as one school and then gather into the bird.
// They part around the pointer; a click or tap scatters them and they regroup.
// Runs only while on screen. Reduced motion: the formed mark, still.
// Has a pause button because it moves for more than five seconds (WCAG 2.2.2).

// 0 teal, 1 blue, 2 the logo's navy (drawn light on Ink, where navy would vanish)
const TONES = ["#00BEAF", "#2E8FE0", "#D6E6F5"];
const FORM_HOLD = 7000;
const SWIM_TIME = 3400;

export function ShoalCanvas({ className = "" }: { className?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(false);
  const scatterRef = useRef<() => void>(() => {});
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!wrap || !canvas || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const n = shoal.p.length / 3;
    const hx = new Float32Array(n), hy = new Float32Array(n);
    const tone = new Uint8Array(n);
    for (let i = 0; i < n; i++) {
      hx[i] = shoal.p[i * 3];
      hy[i] = shoal.p[i * 3 + 1];
      tone[i] = shoal.p[i * 3 + 2];
    }
    const px = new Float32Array(n), py = new Float32Array(n);
    const vx = new Float32Array(n), vy = new Float32Array(n);
    const tx = new Float32Array(n), ty = new Float32Array(n);
    const ph = new Float32Array(n), ph2 = new Float32Array(n), stiff = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      ph[i] = Math.random();
      ph2[i] = Math.random();
      // fish nearer the tail of the logo (left) arrive later: the shoal "flows" into the bird
      stiff[i] = 0.55 + 0.9 * (hx[i] / shoal.w) * 0.6 + Math.random() * 0.35;
    }

    let W = 0, H = 0, dot = 2;
    let placed = false;
    const layout = () => {
      const r = wrap.getBoundingClientRect();
      W = r.width;
      H = r.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const scale = Math.min((W * 0.82) / shoal.w, (H * 0.82) / shoal.h);
      const ox = (W - shoal.w * scale) / 2;
      const oy = (H - shoal.h * scale) / 2;
      for (let i = 0; i < n; i++) {
        tx[i] = ox + hx[i] * scale;
        ty[i] = oy + hy[i] * scale;
      }
      dot = Math.max(1.4, 6 * scale * 0.62);
      if (!placed) {
        placed = true;
        for (let i = 0; i < n; i++) {
          if (still) {
            px[i] = tx[i];
            py[i] = ty[i];
          } else {
            // start as a loose school off to the left
            const a = ph[i] * Math.PI * 2;
            const rr = 30 + ph2[i] * Math.min(W, H) * 0.3;
            px[i] = W * 0.12 + Math.cos(a) * rr;
            py[i] = H * 0.7 + Math.sin(a) * rr * 0.5;
          }
        }
      }
    };

    let mode: "swim" | "form" = "swim";
    let modeAt = performance.now();
    let started = false;
    const pointer = { x: -9999, y: -9999, on: false };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      ctx.lineCap = "round";
      ctx.lineWidth = dot;
      for (let k = 0; k < 3; k++) {
        ctx.strokeStyle = TONES[k];
        ctx.beginPath();
        for (let i = 0; i < n; i++) {
          if (tone[i] !== k) continue;
          const sp = Math.hypot(vx[i], vy[i]);
          const len = Math.min(sp * 0.03, dot * 3.2);
          const a = sp > 4 ? Math.atan2(vy[i], vx[i]) : -0.35;
          ctx.moveTo(px[i] - Math.cos(a) * len, py[i] - Math.sin(a) * len);
          ctx.lineTo(px[i] + 0.01, py[i]);
        }
        ctx.stroke();
      }
    };

    const step = (now: number, dt: number) => {
      // the cycle: swim, gather into the bird, hold, swim again
      const since = now - modeAt;
      if (mode === "swim" && since > SWIM_TIME) {
        mode = "form";
        modeAt = now;
      } else if (mode === "form" && since > FORM_HOLD + 2600) {
        mode = "swim";
        modeAt = now;
      }
      const t = now / 1000;
      const m = Math.min(W, H);
      // the school's centre wanders on a slow figure of eight
      const cx = W / 2 + Math.cos(t * 0.55) * W * 0.26;
      const cy = H / 2 + Math.sin(t * 1.1) * H * 0.16;
      const R = 90;
      for (let i = 0; i < n; i++) {
        let gx: number, gy: number, K: number;
        if (mode === "swim") {
          const a = ph[i] * Math.PI * 2 + t * (0.5 + ph2[i] * 0.5);
          const rr = (0.06 + ph2[i] * 0.2) * m;
          gx = cx + Math.cos(a) * rr * 1.5;
          gy = cy + Math.sin(a) * rr * 0.55;
          K = 3.2 * stiff[i];
        } else {
          gx = tx[i] + Math.sin(t * 1.4 + ph[i] * 20) * 0.9;
          gy = ty[i] + Math.cos(t * 1.2 + ph2[i] * 17) * 0.9;
          K = 10 * stiff[i];
        }
        const D = 2 * Math.sqrt(K) * 0.78;
        let ax = (gx - px[i]) * K - vx[i] * D;
        let ay = (gy - py[i]) * K - vy[i] * D;
        if (pointer.on) {
          const dx = px[i] - pointer.x;
          const dy = py[i] - pointer.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < R * R && d2 > 0.01) {
            const d = Math.sqrt(d2);
            const f = (1 - d / R) * 2600;
            ax += (dx / d) * f;
            ay += (dy / d) * f;
          }
        }
        vx[i] += ax * dt;
        vy[i] += ay * dt;
        px[i] += vx[i] * dt;
        py[i] += vy[i] * dt;
      }
    };

    let raf = 0;
    let last = 0;
    let visible = false;
    const frame = (now: number) => {
      raf = 0;
      if (!visible) return;
      if (!pausedRef.current) {
        const dt = Math.min((now - last) / 1000, 1 / 30);
        step(now, dt);
        draw();
      }
      last = now;
      raf = requestAnimationFrame(frame);
    };
    const run = () => {
      if (still || raf) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    layout();
    draw();

    const ro = new ResizeObserver(() => {
      layout();
      if (still) {
        for (let i = 0; i < n; i++) {
          px[i] = tx[i];
          py[i] = ty[i];
        }
      }
      draw();
    });
    ro.observe(wrap);

    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (visible && !started) {
          started = true;
          mode = "swim";
          modeAt = performance.now() - SWIM_TIME + 1400; // a short swim, then the first gathering
        }
        if (visible) run();
      },
      { threshold: 0.15 },
    );
    io.observe(wrap);

    const toLocal = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
    };
    const onMove = (e: PointerEvent) => {
      toLocal(e);
      pointer.on = true;
    };
    const onLeave = () => {
      pointer.on = false;
    };
    scatterRef.current = () => {
      if (still) return;
      mode = "swim";
      modeAt = performance.now() - SWIM_TIME + 1800;
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2;
        const s = 300 + Math.random() * 700;
        vx[i] += Math.cos(a) * s;
        vy[i] += Math.sin(a) * s;
      }
    };
    const onDown = (e: PointerEvent) => {
      toLocal(e);
      scatterRef.current();
    };
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    canvas.addEventListener("pointerdown", onDown);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      canvas.removeEventListener("pointerdown", onDown);
    };
  }, []);

  return (
    <div ref={wrapRef} className={`shoal-canvas relative ${className}`}>
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="The Irifly logo drawn by hundreds of small fish that swim as one school and gather into a bird"
        className="absolute inset-0 h-full w-full touch-pan-y"
      />
      <div className="absolute bottom-0 right-0 flex gap-2">
        <button type="button" onClick={() => scatterRef.current()} className="shoal-btn">
          Scatter
        </button>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="shoal-btn"
          aria-pressed={paused}
        >
          {paused ? "Play" : "Pause"}
        </button>
      </div>
    </div>
  );
}
