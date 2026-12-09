"use client";

import { useState } from "react";

// Pauses and resumes the moving tech columns (sets data-paused on the nearest .tech-cols).
export function MotionToggle() {
  const [paused, setPaused] = useState(false);
  return (
    <button
      type="button"
      aria-pressed={paused}
      className="tech-pause"
      onClick={(e) => {
        const next = !paused;
        setPaused(next);
        e.currentTarget.closest(".tech-cols")?.setAttribute("data-paused", String(next));
      }}
    >
      <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
        <path d={paused ? "M4 2.5v11l9-5.5z" : "M4 2.5h3v11H4zM9 2.5h3v11H9z"} fill="currentColor" />
      </svg>
      {paused ? "Play" : "Pause"}
    </button>
  );
}
