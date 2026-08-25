# Village des Fourmis — Resort Website

A premium, multilingual (Arabic / French / English) resort website for
Village des Fourmis in Bou Zadjar, Algeria. Built with React, TypeScript,
Vite, Tailwind CSS, Framer Motion, and structured for a true 360° panorama
viewer via `@photo-sphere-viewer/core`.

## Design language

The site's signature motif is the **porthole** — the round windows carved
into the resort's own sculpted white villas. It reappears throughout the UI
as circular image frames, nav accents, and the hero's zoom controls, so the
site's visual identity is drawn directly from the architecture rather than
generic Mediterranean/Santorini clichés.

Palette: pearl white, soft sky blue, sand beige, warm dawn yellow, and a
deep ocean blue, all sampled from the resort's own photography.
Typography: Fraunces (a warm, organic display serif that echoes the
sculpted architecture) paired with Inter for body text, and Cairo for
Arabic in both roles.

## Getting started

```bash
npm install
npm run dev
```

Open the printed local URL (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview
```

The production build is emitted to `dist/`.

## Project structure

```
public/images/
  hero/            5 resort photos powering the panoramic hero slider
  gallery/         Gallery section photos
  accommodation/   Villa showcase photos
  activities/       Empty — see PLACEHOLDER_IMAGES.md
src/
  components/      One component per section (Hero, About, Accommodation,
                    Activities, Gallery, Booking, LocationMap, Contact, Footer)
  data/content.ts  Single source of truth for every image path and resort
                    detail (phone, address, map link) — edit here first
  i18n/            Translation files (en/fr/ar) and language config
```

## Multilingual / RTL

Language switching is instant (no page reload) via `react-i18next`.
Switching to Arabic flips `<html dir="rtl">` automatically and swaps the
UI font to Cairo. All copy — nav, hero, section headings, form labels,
footer — is translated in all three languages
(`src/i18n/locales/{en,fr,ar}.json`).

## Booking form

The form in `src/components/Booking.tsx` currently shows a success state on
submit without sending data anywhere — wire the `handleSubmit` function up
to your email service, CRM, or booking API of choice.

## 360° hero / adding more photography

See `PLACEHOLDER_IMAGES.md` for exactly how to:
- Add photos for the 8 activity cards (currently gradient + icon placeholders)
- Drop in a real equirectangular 360° photo to switch the hero from the
  drag-slider into a true interactive 360° viewer

## Contact details used on the site

- Phone: 0558783729
- Address: HR8X+P93, Bou Zadjar, Algeria
- Map: Google Maps embed centered on the resort's Plus Code
