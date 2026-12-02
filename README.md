# NovaGlasses (React)

A Salla React theme for eyewear stores. Built on `@salla.sa/twilight-theme-engine` (TanStack Start).

## What it adds on top of the starter

- **Home blocks** (merchant-placed from the theme editor): hero, scrolling headline strip, shop by frame shape, frame size guide, lens comparison slider, face-shape guide.
- **Frame finder page** at `/frame-finder`: pick a face shape, optionally save your glasses size, and see frames ranked by how close their size is.
- **Product page fit widget** (hook slot `product:single.form.end`): compares the frame size in the product subtitle (for example `52-18-140`) with the size the visitor saved. The size stays in the visitor's browser.
- **Motion**: scroll reveals, floating hero frames, page-to-page fade (View Transitions), hover effects. One merchant switch (`nova_motion`) and the visitor's reduced-motion setting both turn it off.
- Original SVG frame and face drawings. No third-party artwork.

## Develop

```bash
pnpm install
pnpm dev          # storefront at /ar and /en
pnpm build
pnpm typecheck    # needs app/routeTree.gen.ts, which pnpm dev generates
pnpm test
pnpm check:manifest
```

## Notes

- Sizes are read from the product subtitle or name. Format: three numbers, lens width, bridge, temple length in mm.
- The comparison is numbers only and says so on the page.
- The Twig version of this theme lives on the `main` branch of the same repository.
