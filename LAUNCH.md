# Launch checklist (from the brief)

Ticked = done in the code and checked here. Unticked = needs you or the live server.

## Build
- [x] Next.js 16 App Router, TypeScript, Tailwind CSS 4, static export to `out/`
- [x] Fonts self-hosted (Bricolage Grotesque, IBM Plex Sans), Latin subset, font-display swap
- [x] Images as WebP, explicit width and height, responsive sizes, lazy below the first screen
- [x] Contact form: PHP endpoint, server-side validation, honeypot, per-IP rate limit, settings outside public_html, nothing secret in the code
- [x] Loading, success and error states; error message shows the fallback email
- [x] WhatsApp link opens a chat with a pre-filled first line
- [x] .htaccess: HTTPS redirect, custom 404, long cache on assets, HSTS, X-Content-Type-Options, Referrer-Policy, content security policy

## Performance (mobile Lighthouse, local server with compression)
- [x] Performance 96 to 100 on every page, layout shift 0
- [ ] Re-run on the live domain after upload
- [x] No third-party script on first load

## SEO
- [x] Unique title (under 60 characters) and description (under 155) on every page
- [x] Open Graph and Twitter tags with /og-image.png
- [x] Organization on every page, SoftwareApplication with INR offers on /work/irifly-crm, BreadcrumbList on inner pages
- [x] sitemap.xml, robots.txt, canonical URLs, 404 is noindex
- [ ] Submit https://irifly.com/sitemap.xml in Google Search Console
- [ ] Analytics: choose GA4 or a cookie-free tool; add its host to the CSP in .htaccess and update the privacy page

## Accessibility (WCAG 2.2 AA)
- [x] Text contrast 4.5:1 or more; the teal accent is never text on white
- [x] Visible focus ring everywhere, skip link
- [x] Keyboard: mobile menu (focus moves in, stays in, Escape returns), service rows reveal their image on focus
- [x] Alt text on every image; decorative ones empty
- [x] Form fields labelled, errors tied to their field, first error focused
- [x] prefers-reduced-motion turns all motion off

## Content and legal
- [x] All yellow placeholders removed (9 Dec 2026). Lines with no answer were dropped; these were written in and are worth a read:
  - Privacy: enquiries kept 12 months after last contact; requests answered within 30 days; last updated 9 December 2026
  - Terms: courts at Vadodara, Gujarat; last updated 9 December 2026
  - Process, Support step: "We stay on after launch: we fix what breaks, keep it up to date and build what you need next."
- [ ] Have a lawyer read Privacy and Terms
- [ ] Check CRM prices against crm.irifly.com on launch day
- [ ] Have a lawyer review /privacy and /terms

## Launch
- [ ] Back up the current site and its database
- [ ] Upload everything inside `out/` to public_html (including `.htaccess` and `api/`)
- [ ] Create `irifly-config/mail.php` next to public_html (see README)
- [ ] Test on Chrome, Safari, Firefox, Edge, an iPhone and a mid-range Android
- [ ] Check crm.irifly.com still opens and signs in
- [ ] Send a real message through the live contact form
