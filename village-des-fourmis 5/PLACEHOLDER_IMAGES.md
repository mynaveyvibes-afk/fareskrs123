# Adding the remaining photography

Five real photos of Village des Fourmis are already in place and wired into
the site (hero, gallery, accommodation). Two things are still using
placeholders because the source photos weren't provided:

## 1. Activity cards (8 cards, currently a gradient + icon)

Drop photos into `public/images/activities/` using these exact filenames,
then open `src/data/content.ts` and set the matching `image` field from
`null` to the path — the gradient/icon placeholder is replaced automatically,
no other code changes needed.

| Activity | Suggested filename | content.ts id |
|---|---|---|
| Horse Riding | `horse-riding.jpg` | `horseRiding` |
| Scuba Diving | `scuba-diving.jpg` | `scubaDiving` |
| Swimming | `swimming.jpg` | `swimming` |
| Quads | `quads.jpg` | `quads` |
| Motorcycles | `motorcycles.jpg` | `motorcycles` |
| Beach Activities | `beach.jpg` | `beach` |
| Family Experiences | `family.jpg` | `family` |
| Sunset Experiences | `sunset.jpg` | `sunset` |

Example edit in `src/data/content.ts`:

```ts
{ id: 'horseRiding', image: '/images/activities/horse-riding.jpg', icon: 'horse' },
```

## 2. True 360° panorama

The hero currently uses a draggable multi-image panoramic slider built from
your five uploaded photos (`src/components/PanoramicHero.tsx`), with zoom,
touch/mouse drag, parallax, and floating particles.

The moment you have a real equirectangular (2:1 aspect ratio) 360° photo of
the resort, do this:

1. Add the file to `public/images/hero/`, e.g. `360-panorama.jpg`.
2. In `src/data/content.ts`, set:
   ```ts
   export const panorama360Src: string | null = '/images/hero/360-panorama.jpg'
   ```

That's it — `PanoramicHero.tsx` automatically switches from the slider to a
real interactive 360° viewer (`src/components/True360Viewer.tsx`, built on
`@photo-sphere-viewer/core`), keeping the same zoom and drag interactions.

## Everything else

All other images (hero slider, gallery, accommodation) are your real
photos, organized under `public/images/`. To swap or add more, edit the
arrays at the top of `src/data/content.ts` — every component reads image
paths from that single file.
