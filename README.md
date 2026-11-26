# The Virtual Shelf

A Next.js web application for showcasing a personal bottle collection on a wooden shelf grid with interactive tasting-note modals.

## Features

- **Wooden Shelf Grid:** Displays bottles in a framed shelf layout (`components/ShelfRack.tsx`) padded cleanly to multiples of 12 cells.
- **Interactive Bottle Cards:** Each card (`components/BottleCard.tsx`) shows the bottle image, spirit-type badge, name, and ABV with type-matched hover glow and keyboard accessibility (`Enter` / `Space`).
- **Detail Modal:** Clicking a bottle opens a modal (`components/BottleModal.tsx`) with ABV, bottle volume (`ml`), country of origin with flag emoji, optional vintage year, and tasting notes (`Escape`, backdrop click, or close button to dismiss).
- **JSON-Driven Catalog:** All 32 bottles are defined in order in `data/bottles.json`, with spirit types, badge/glow colors, and origin flags configured in `lib/bottles.ts`.

## Tech Stack

- [Next.js](https://nextjs.org/) (`^16.3.5`) with App Router
- [React](https://react.dev/) (`^19.0.0`)
- [TypeScript](https://www.typescriptlang.org/) (`^5`)
- Custom CSS (`app/globals.css`) with `Playfair Display` and `Inter` via `next/font/google`

## Project Structure

```text
app/
  globals.css         # Global styles, wood shelf grid, card & modal styling
  layout.tsx          # Root layout, Google Fonts, and page metadata
  page.tsx            # Home page rendering ShelfRack with bottles data
components/
  BottleCard.tsx      # Individual shelf bottle card
  BottleModal.tsx     # Bottle detail & tasting notes modal
  ShelfHero.tsx       # Header hero component
  ShelfRack.tsx       # Grid container & modal state
data/
  bottles.json        # Ordered list of bottles in the collection
lib/
  bottles.ts          # Bottle types, spirit colors/glows, origin flags, data helpers
public/
  images/             # Wood texture, default fallback images, and bottle photos (bottles/)
```

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Run the development server:

   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

- `npm run dev` — Start the Next.js development server
- `npm run build` — Create a production build
- `npm run start` — Serve the production build
- `npm run lint` — Run Next.js ESLint checks

## Adding or Updating Bottles

Edit `data/bottles.json` to add, reorder, or update entries:

```json
{
  "id": "unique-slug",
  "name": "Bottle Name",
  "brand": "Brand / Distillery",
  "type": "Whisky",
  "origin": "India",
  "abv": 43,
  "volume": 750,
  "description": "Tasting notes and bottle details.",
  "imagePath": "/images/bottles/example.png"
}
```

Supported `type` values are `Whisky`, `Gin`, `Rum`, `Vodka`, `Tequila`, `Liqueur`, `Cognac`, `Brandy`, and `Other`. Default fallback images (such as `/images/whisky.png` or `/images/gin.png`) live in `public/images/`.
