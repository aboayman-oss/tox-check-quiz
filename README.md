# Tox Check Quiz — Safe or Toxic?

A 60-second, mobile-first quiz for the **Toxic Truth** university toxicology awareness campaign. It covers the dangers of mixing household cleaning products. Students scan the flyer QR code, judge 8 common cleaning mixes as **Safe** or **Toxic**, and get instant feedback after each answer: the chemistry, the reaction, and a one-line safety tip.

> For educational awareness only. This does not replace professional medical or pharmacist advice.

## What's inside

| Mix | Verdict | What happens |
| --- | --- | --- |
| Bleach + White Vinegar | Toxic | Chlorine gas (Cl₂) |
| Bleach + Acidic Toilet Cleaner | Toxic | Rapid chlorine gas (Cl₂) |
| Bleach + Glass Cleaner (Ammonia) | Toxic | Chloramine gas |
| Bleach + Rubbing Alcohol 70% | Toxic | Chloroform (CHCl₃) |
| Hydrogen Peroxide + White Vinegar | Toxic | Peracetic acid |
| Dish Soap + Warm Water | Safe | No reaction |
| White Vinegar + Baking Soda | Safe | Neutralizes to CO₂ + water |
| Bleach + Cold Water | Safe | Simple dilution |

The results screen shows the score, an awareness badge (**Lab-Grade Safe** / **Proceed with Caution** / **Hazmat Alert**), the golden rule, an **In Case of Exposure** card (with a one-tap call to 123), a retake button and a recap of every answer.

## Stack

Plain static HTML, CSS and JS with no framework and no dependencies, so it loads instantly on mobile data.

```
public/
  index.html, styles.css, app.js
  favicon.png, apple-touch-icon.png   ← diamond icon from the campaign logo
  images/
    brand/                ← Toxic Truth logo (landing screen, link previews) + header mark
    illustrations/*.svg   ← custom product illustrations (always available)
    *.jpg|png|webp        ← optional product photos (see below)
scripts/build-image-manifest.mjs
vercel.json               ← serves /public, runs the manifest script on deploy
```

## Adding real product photos

Every product card shows its SVG illustration by default. To use a photo, drop a `.jpg`, `.png`, `.webp` or `.avif` file into `public/images/` with one of these names, then commit and push:

| Product | File names (first match wins) |
| --- | --- |
| Bleach | `bleach`, `clorox` |
| Acidic Toilet Cleaner | `toilet-cleaner`, `flash`, `harpic` |
| Dish Soap | `dish-soap`, `pril`, `fairy` |
| White Vinegar | `vinegar`, `white-vinegar` |
| Rubbing Alcohol 70% | `alcohol`, `rubbing-alcohol` |
| Glass Cleaner (Ammonia) | `glass-cleaner`, `glance`, `ammonia` |
| Baking Soda | `baking-soda` |
| Hydrogen Peroxide | `hydrogen-peroxide`, `peroxide` |
| Cold Water | `water-cold`, `cold-water` |
| Warm Water | `water-warm`, `warm-water` |

Examples: `public/images/bleach.jpg`, `public/images/flash.png`. Square images with a white or transparent background look best, and under about 80 KB each keeps the quiz fast.

On every Vercel deploy, `scripts/build-image-manifest.mjs` lists the photos in `images/manifest.json`, and the app picks them up automatically. A photo that fails to load falls back to its illustration. To preview photos locally, run the script yourself:

```bash
node scripts/build-image-manifest.mjs
```

## Run locally

```bash
python -m http.server 5173 --directory public
# or: npx serve public
```

Then open http://localhost:5173.

## Deploy

```bash
vercel --prod
```
