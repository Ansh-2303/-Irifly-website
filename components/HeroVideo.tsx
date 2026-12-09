"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A short silent loop laid over the hero photo on desktop. The photo stays the LCP element
 * and the poster: the video gets its source only after the page has loaded and the browser
 * is idle, and only at 1024 px and wider, without reduced motion and without Save-Data.
 * It fades in once frames are playing. A pause button is required by WCAG 2.2.2, since the
 * loop runs for longer than five seconds next to other content.
 */
export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const wide = window.matchMedia("(min-width: 1024px)");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (!wide.matches || still.matches || conn?.saveData) return;

    let cancelled = false;
    let idleId: number | undefined;
    const start = () => {
      if (cancelled) return;
      const webm = document.createElement("source");
      webm.src = "/video/hero-loop.webm";
      webm.type = "video/webm";
      const mp4 = document.createElement("source");
      mp4.src = "/video/hero-loop.mp4";
      mp4.type = "video/mp4";
      video.append(webm, mp4);
      video.load();
      video.play().catch(() => {});
    };
    const schedule = () => {
      if ("requestIdleCallback" in window) idleId = window.requestIdleCallback(start, { timeout: 2500 });
      else idleId = globalThis.setTimeout(start, 1200) as unknown as number;
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });

    const onPlaying = () => setVisible(true);
    video.addEventListener("playing", onPlaying);

    // Turning on reduced motion or shrinking the window back to tablet size stops the loop.
    const stop = () => {
      if (still.matches || !wide.matches) {
        video.pause();
        setVisible(false);
      }
    };
    still.addEventListener("change", stop);
    wide.addEventListener("change", stop);

    return () => {
      cancelled = true;
      window.removeEventListener("load", schedule);
      if (idleId !== undefined) {
        if ("cancelIdleCallback" in window) window.cancelIdleCallback(idleId);
        window.clearTimeout(idleId);
      }
      video.removeEventListener("playing", onPlaying);
      still.removeEventListener("change", stop);
      wide.removeEventListener("change", stop);
    };
  }, []);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
      setPaused(false);
    } else {
      video.pause();
      setPaused(true);
    }
  };

  return (
    <>
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        disablePictureInPicture
        className={`hero-video pointer-events-none absolute inset-0 hidden h-full w-full object-cover lg:block ${
          visible ? "is-playing" : ""
        }`}
      />
      {visible && (
        <button
          type="button"
          onClick={toggle}
          className="absolute bottom-4 left-4 hidden size-10 items-center justify-center rounded-full bg-ink/70 text-paper transition-colors hover:bg-ink focus-visible:bg-ink lg:flex"
        >
          <span className="sr-only">{paused ? "Play background video" : "Pause background video"}</span>
          {paused ? (
            <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 fill-current">
              <path d="M4 2.5v11l9-5.5z" />
            </svg>
          ) : (
            <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 fill-current">
              <path d="M4 2.5h3v11H4zM9 2.5h3v11H9z" />
            </svg>
          )}
        </button>
      )}
    </>
  );
}
