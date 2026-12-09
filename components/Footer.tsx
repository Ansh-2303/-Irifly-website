import Link from "next/link";
import { site, whatsappHref } from "@/lib/site";
import { Logo } from "./Logo";

const main = [
  { href: "/services/", label: "Services" },
  { href: "/work/", label: "Work" },
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Get in touch" },
];

export function Footer() {
  const linkCls = "text-fog underline-offset-4 hover:text-white hover:underline";
  return (
    <footer className="on-ink bg-ink text-fog">
      <div className="container-site grid gap-12 py-20 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-5">
          <Link href="/" className="-m-1 inline-block p-1">
            <Logo onInk />
          </Link>
          <p className="mt-6 max-w-[38ch]">
            A software studio in {site.city} that builds web apps, mobile apps and business systems, and runs Irifly CRM.
          </p>
          <p className="mt-6">
            <a href={site.crm.home} className="font-medium text-sky underline-offset-4 hover:underline">
              Sign in to Irifly CRM at crm.irifly.com
            </a>
          </p>
        </div>

        <nav aria-label="Footer" className="lg:col-span-2">
          <h2 className="font-sans text-base font-medium text-white">Site</h2>
          <ul className="mt-4 space-y-2.5">
            {main.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkCls}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className="font-sans text-base font-medium text-white">Contact</h2>
          <ul className="mt-4 space-y-2.5">
            <li>
              <a href={`mailto:${site.email}`} className={linkCls}>{site.email}</a>
            </li>
            <li>
              <a href={site.phoneHref} className={`${linkCls} tabular`}>{site.phoneDisplay}</a>
            </li>
            <li>
              <a href={whatsappHref} className={linkCls}>WhatsApp us</a>
            </li>
            <li>
              {site.address ?? <>{site.city}, {site.state}, India</>}
            </li>
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h2 className="font-sans text-base font-medium text-white">Elsewhere</h2>
          <ul className="mt-4 space-y-2.5">
            <li><a href={site.social.linkedin} className={linkCls}>LinkedIn</a></li>
            <li><a href={site.social.instagram} className={linkCls}>Instagram</a></li>
            {site.social.x && <li><a href={site.social.x} className={linkCls}>X</a></li>}
            {site.social.github && <li><a href={site.social.github} className={linkCls}>GitHub</a></li>}
          </ul>
        </div>
      </div>

      {/* The tagline, set large in the display face */}
      <div className="container-site overflow-hidden pb-10 lg:pb-14">
        <p className="display-tight font-display text-[clamp(2.75rem,0.5rem+6.6vw,7.5rem)] font-bold leading-[0.95] text-white">
          {site.tagline.split(" ").map((w, i) => (
            <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
              <span className="footer-word inline-block" style={{ ["--i" as string]: i }}>{w}</span>
              {"\u00a0"}
            </span>
          ))}
        </p>
      </div>

      <div className="container-site">
        <div className="flex flex-col gap-3 border-t border-white/10 py-8 text-xs sm:flex-row sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.legalName}
        </p>
        <p className="flex gap-6">
          <Link href="/privacy/" className={linkCls}>Privacy</Link>
          <Link href="/terms/" className={linkCls}>Terms</Link>
        </p>
        </div>
      </div>
    </footer>
  );
}
