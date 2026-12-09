# Irifly Technologies website

Next.js 16 (App Router, TypeScript), Tailwind CSS 4, static export. The build is plain files in `out/` for Hostinger.

## Run it on Windows (PowerShell)

Needs Node.js 20.9 or newer (`node -v`). Get it from nodejs.org if missing.

```powershell
Set-Location "C:\irifly website claude"
npm install
npm run dev        # open http://localhost:3000
```

If PowerShell says "running scripts is disabled", run this once and try again:

```powershell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```

## Build for Hostinger

```powershell
npm run build      # writes the whole site to .\out
```

Upload everything inside `out` (including the hidden `.htaccess` and the `api` folder) to `public_html`.

## Contact form setup (once, on Hostinger)

1. In hPanel, create a mailbox on irifly.com to send from (for example a no-reply address).
2. Using File Manager, create a folder **next to** `public_html`, not inside it: `irifly-config`.
3. Upload `deploy/irifly-config/mail.example.php` into it, rename it to `mail.php`, and fill in `to`, `from`, `smtp_user`, `smtp_pass`.
4. Send a test message from the live site.

The form posts to `/api/contact.php`. It does not run under `npm run dev`; test it on Hostinger.

## Images

Real images: save the PNG in `source-images/` with the exact name from the brief (for example `service-web.png`), then:

```powershell
npm run images
npm run build
```

A photo whose source file is missing is simply left out of the page (industries without a photo show as text rows).

## Fonts

Bricolage Grotesque is self-hosted from `app/fonts/` (Latin only, weights 500–700, optical sizes 24–96, cut down
from the open-source variable font with fontTools; licence in `Bricolage-OFL.txt`). IBM Plex Sans is downloaded by
next/font at build time and served from this site.

## Share image

`public/og-image.png` (1200 x 630) was rendered from the site's own fonts and logo. Replace the file to change it.

## Motion

- Hero: the headline sets in line by line (CSS, 600 ms). No fades, so nothing delays the first paint.
- Scroll, all with CSS scroll timelines (no JavaScript): the line-drawn bird and shoal from the logo gather in the
  intro (`components/ShoalMotif.tsx`, traced from the logo with potrace), the CRM screens fan out, the process line
  draws itself and runs on past launch, and a hairline appears under the sticky header.
- Browsers without scroll timelines show the finished state. Reduced motion turns every effect off.

## Where things live

- `lib/site.ts`: every company fact (email, phone, address, socials). Change once here.
- `lib/content.ts`: page copy from the brief.
- `lib/screens.ts`: Irifly CRM screenshot names and alt text. Add a real screen by saving it in `source-images/`, adding its crop to `scripts/images.mjs`, then `npm run images`.
- `app/globals.css`: design tokens (colour, type scale, radius, motion).
- `LAUNCH.md`: the brief's launch checklist and what is still open.
- Office address and hours appear automatically once `address` and `hours` are set in `lib/site.ts`.

## Hero video

- `public/video/hero-loop.webm` (VP9, 180 KB) and `hero-loop.mp4` (H.264, 245 KB): 9-second silent square loop cut from the Gemini clip (kept in `source-images/`, not shipped). The last second cross-fades into the first, so the loop has no jump; the crop leaves out Gemini's sparkle mark.
- `components/HeroVideo.tsx` lays it over the hero photo, which stays the LCP image and the poster. The source is attached only after `load` + idle, at 1024 px and wider, without reduced motion or Save-Data. Phones and tablets never download it.
- A pause button sits in the bottom-left corner (WCAG 2.2.2: moving content longer than 5 seconds needs a way to stop it).
- To replace the clip, re-encode with ffmpeg:
  `ffmpeg -i in.mp4 -vf "crop=720:720:320:0" -an -c:v libvpx-vp9 -b:v 0 -crf 42 hero-loop.webm`
  `ffmpeg -i in.mp4 -vf "crop=720:720:320:0" -an -c:v libx264 -crf 30 -preset veryslow -movflags +faststart hero-loop.mp4`

## Motion added in the final pass

- Hero: a teal stroke draws under "keeps working" after the headline rises.
- Page changes: the new page settles in (380 ms); never on the first load. `app/template.tsx`.
- Nav: a teal line grows under the hovered link and stays under the current page.
- Services list: a blue rule runs across the hovered row and the title shifts slightly.
- Photos below the fold open from a slightly inset frame as they scroll in (CSS scroll timeline, no JavaScript).
- Buttons press down 1 px. All of it is off under reduced motion.
