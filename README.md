# hopscot-app.github.io

Astro static website for Hopscot.

```sh
npm install
npm run dev
```

Production output: `npm run build` (generated in `dist/`).

## Theme animation attribution

The Illogical Impulse wiki at [3640b85](https://github.com/end-4/dots-hyprland-wiki/tree/3640b85f64ce7b72609f454919a507c5bebc4af4) uses `starlight-theme-nova@0.9.5`, which delegates the animation to `astro-theme-toggle@0.7.0` by ocavue. The animation in `src/scripts/theme-transition.ts` is adapted from that package's `lib/handle-toggle-click.ts`, and the early theme initialization from `lib/theme-script.ts`. See the [MIT license](licenses/astro-theme-toggle-MIT.txt). The adaptation uses a native button, respects reduced-motion preferences, and stores explicit theme choices.

## Structural foundation

The website provides the shared header, footer, Geist typography, content pages, a system-theme control, native cross-document transitions, section reveal and hover/press feedback. The desktop crossover is a GSAP-driven schematic illustration, with a cyan, departing-edge Glow profile based on the application renderer. It is not an application recording.

Brand icon: copied from the application's `resources/io.github.revanthlol.Hopscot.svg`. Geist and Geist Mono are self-hosted through Fontsource packages.

## Site content

The application repository at tag `v0.11.2` is the reference for the guides. Markdown articles live in `src/content/docs/`; Astro builds the documentation index, search content, article navigation and sitemap from the collection.

`src/data/release.json` is a snapshot of the public GitHub release returned by `gh release view v0.11.2 -R hopscot-app/hopscot`, including uploaded asset names, URLs, sizes and checksums. Update the snapshot and version-specific guides together when reviewing a new release.

The homepage image comes from the application's `screenshots/hopscot-ui.png`, converted to WebP with its LAN address obscured. It depicts the checked-in pairing screen; replace it with sanitized, approved Devices screenshots when available. The Windows/Linux marks come from the application checkout. The benchmark page uses the historical 13 December 2026 development report; no new application measurements were performed.

Use `npm run check` for Astro type diagnostics, `npm run build` for the static site, and `npm run preview` to review generated output. GitHub Pages publishes `dist/` through `.github/workflows/deploy.yml`, after type checking and a production build on the main branch.
