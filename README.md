# DND Shield India — Landing Page

Premium, conversion-focused landing page for the Android app **DND Shield India** — a privacy-first, on-device guardian against spam calls and telemarketing fraud, with TRAI DND (`1909`) activation and guided Sanchar Saathi reporting.

> Independent project. Not affiliated with TRAI, DoT, Sanchar Saathi, or the Government of India.

## Tech Stack

- **Next.js 16** (App Router, Turbopack) + **React 19**
- **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion** + **Lucide React**

## Local Development

```bash
npm install
npm run dev
```

The dev server runs on **http://localhost:3002**.

Or double-click `START-LANDING.bat` on Windows (production build + start on port `3002`).

## Production Build

```bash
npm run build
npm run start
```

## Project Structure

- `src/app/page.tsx` — Section composition and page flow
- `src/app/layout.tsx` — Metadata, fonts, viewport
- `src/app/globals.css` — Tailwind v4 theme tokens and shared CSS classes
- `src/components/sections/` — Navbar, Hero, Stats, Features, Screenshots, Why India, Citizen Benefits, Government Benefits, How It Works, Download CTA, Footer
- `public/images/screens/` — Real app screenshots captured from the running app on Android (no mockups)
- `public/downloads/dnd-shield-india.apk` — Direct APK download served by the page

## Deploying to Vercel

This repository is a standalone Next.js app (no monorepo root directory configuration needed). Import the repository in Vercel with the default **Next.js** framework preset; `npm run build` works out of the box.

## Note on the Bundled APK

Before a public store-grade launch, replace `public/downloads/dnd-shield-india.apk` with your **signed release APK** (same path) if you want to serve a release build rather than the current debug APK.
