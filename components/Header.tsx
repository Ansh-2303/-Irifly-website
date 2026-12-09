"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { nav } from "@/lib/site";
import { Logo } from "./Logo";

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname() ?? "/";
  const isCurrent = (href: string) => !href.includes("#") && pathname.startsWith(href);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    panelRef.current?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
      if (e.key === "Tab" && panelRef.current) {
        // keep focus inside the open menu (button + links)
        const items = [buttonRef.current, ...panelRef.current.querySelectorAll<HTMLElement>("a")].filter(Boolean) as HTMLElement[];
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-header sticky top-0 z-40 bg-mist">
      <div className="container-site flex h-20 items-center justify-between gap-8">
        <Link href="/" className="-m-1 p-1">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isCurrent(item.href) ? "page" : undefined}
                  className="nav-link text-[0.9375rem] font-medium text-ink transition-colors hover:text-blue"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/contact/"
                className="inline-flex h-11 items-center rounded-[var(--radius-control)] bg-blue px-5 text-[0.9375rem] font-medium text-white transition-colors hover:bg-blue-deep"
              >
                Get in touch
              </Link>
            </li>
          </ul>
        </nav>

        <button
          ref={buttonRef}
          type="button"
          className="-mr-2 inline-flex h-11 items-center gap-2 px-2 font-medium text-ink lg:hidden"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" className="transition-transform duration-150" style={{ transform: open ? "rotate(45deg)" : "none" }}>
            <path d="M3 10h14M10 3v14" stroke="currentColor" strokeWidth="1.5" fill="none" />
          </svg>
        </button>
      </div>

      <div
        ref={panelRef}
        id={panelId}
        hidden={!open}
        className="absolute inset-x-4 top-[4.5rem] rounded-[var(--radius-control)] bg-paper p-2 shadow-menu lg:hidden"
      >
        <nav aria-label="Main">
          <ul>
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isCurrent(item.href) ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className="flex h-12 items-center rounded-[6px] px-4 font-display text-xl font-medium text-ink hover:bg-mist"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="p-2 pt-3">
              <Link
                href="/contact/"
                onClick={() => setOpen(false)}
                className="flex h-12 items-center justify-center rounded-[var(--radius-control)] bg-blue font-medium text-white"
              >
                Get in touch
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
