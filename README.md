# Taperead Academy

A 3-page marketing site for Taperead Academy, a fictional premium financial
markets education brand. Built with Next.js (App Router), TypeScript and
Tailwind CSS v4.

## Pages

- `/` — Homepage
- `/programmes/professional-certificate` — Programme detail
- `/contact` — Enquiry form (client-side validation, no backend)

## Getting started

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

## Build

```bash
npm run build
npm run start
```

> Note: `next/font/google` (Inter, Newsreader, IBM Plex Mono) fetches font
> files from `fonts.googleapis.com` at build time. This requires outbound
> network access to Google Fonts — available by default on Vercel, but it
> will fail to build in network-restricted/offline environments unless that
> domain is reachable.

## Deploying to Vercel

1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import the repository in Vercel.
3. No environment variables or backend services are required — the enquiry
   form is fully client-side.
4. Deploy.

## Design system

- **Colors** — deep navy (`#0B1220`), warm off-white (`#F5F3EE`), muted
  slate (`#667085`), restrained teal (`#1C8C87`) and a subtle warm gold
  (`#B89B5E`), defined as CSS variables in `src/app/globals.css` and exposed
  to Tailwind via `@theme inline`.
- **Type** — Newsreader (display/editorial serif), Inter (body/UI sans),
  IBM Plex Mono (labels, numbering, data captions).
- **Signature visual** — a recurring abstract "market structure" line motif
  (`src/components/marketing/MarketMotif.tsx`) used across the hero and dark
  sections instead of stock photography or a literal trading dashboard.

## Structure

```
src/
  app/                       Routes (homepage, programme, contact)
  components/
    layout/                  Navbar, Footer, Container
    ui/                      Button, SectionHeading, FormField, TrustItem, ProgrammeCard
    marketing/                MarketMotif (signature SVG)
    motion/                  Reveal (scroll-in animation, respects reduced motion)
    home/ | programme/ | contact/   Page-specific sections
```

Taperead Academy is a fictional educational brand created for assessment
purposes.
