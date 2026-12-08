# Polina Semak Portfolio

Portfolio website for a web designer who works with architecture studios.
Next.js (App Router), TypeScript and CSS Modules, ready for Vercel.

## Documents

- [Project plan](docs/project-plan.md): positioning, pages and blocks. We build by this plan.
- [Visual brief](docs/visual-brief.md): colours, type, grid, sand effect and motion.
- Design: Figma frames at 1920 px and 402 px (the file is private).

The two documents are public copies without private links and without the names of reviewed websites.

Where the plan and Figma differ, the code follows Figma. For example, Figma shows four packages and the plan lists three.

## Run locally

Needs Node.js 24.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

```bash
npm run build
npm run typecheck
```

## Changes after Figma

The home page now opens on a blue first screen with a personal photo; the drawing in
"How I work" now turns the ClearPath wireframe into the finished design (drag with a mouse or finger; phones also change it on scroll), and a
"Field notes" photo row was added.

## Pages

| Address | Figma screen |
| --- | --- |
| `/` | Home |
| `/work` | Work |
| `/work/clearpath` | Case study · ClearPath |
| `/services` | Services |
| `/about` | About |
| `/contact` | Contact |
| `/contact/sent` | Contact · After sending (preview address, not indexed) |

## Where things live

- `lib/site.ts`: email, reply time, next opening date, booking link, package prices.
- `app/`: one folder per page, plus the form handler in `app/api/contact`.
- `components/`: header, footer, section grid, form, clock and other shared parts.
- `app/globals.css`: colour and type tokens, blueprint grids.
- `assets/images/`: images exported from Figma.
- `assets/photos/`: Polina's own photos (shown black and white, colour on hover).

## Request form

The form posts to `/api/contact`, which sends mail through [Resend](https://resend.com).
Until `RESEND_API_KEY` is set (see `.env.example`), the form tells the visitor it could not
send and offers a ready-made email instead, so no request is lost silently.

## Deploy to Vercel

Import this repository at [vercel.com/new](https://vercel.com/new). Vercel detects Next.js,
so no build settings are needed. Add the variables from `.env.example` under
Project Settings → Environment Variables.

## Not built yet

- Booking link: set `bookingUrl` in `lib/site.ts`. Until then, "Book a call" opens an email.
- Motion from the visual brief: section reveal, grain flicker and the cursor effect.
