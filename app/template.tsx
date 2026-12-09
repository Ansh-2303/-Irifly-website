"use client";

// Remounts on every navigation. The first page load keeps its own hero entrance, so the
// page-in motion only plays on moves between pages after that.
let hydrated = false;

import { useEffect } from "react";

export default function Template({ children }: { children: React.ReactNode }) {
  const animate = hydrated;
  useEffect(() => {
    hydrated = true;
  }, []);
  return <div className={animate ? "page-in" : undefined}>{children}</div>;
}
