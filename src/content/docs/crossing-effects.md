---
title: "Crossing effects"
description: "Configure visual feedback when the pointer crosses a screen edge."
order: 9.5
source: "https://github.com/hopscot-app/hopscot/blob/v0.11.2/input-emulation/src/crossing_settings.rs"
---

Crossing effects provide visual feedback on the transition between connected computers. They are independent of the input-sharing mechanism. [See the animated Glow illustration](/features/).

## Configure an effect

Open the device arrangement and crossing settings in Hopscot. Choose an effect, adjust the displayed parameters and apply the settings. Use the shared or individual mode according to your workspace's needs. Select Off when you want no crossing overlay.

## Available families

| Family | Presets |
| --- | --- |
| Light | Glow, Beam, Aperture |
| Membrane | Skin, Film, Rupture |
| Sparks | Flint, Filings, Discharge |
| Instrument | Rule, Gauge, Rangefinder |
| Folio | Crease, Pleat, Concertina |
| Selvedge | Thread, Weave, Jacquard |

Glow lights the departing screen edge and fades. Its default duration is 180 ms before applying the configured duration multiplier. Beam uses a longer departure profile. The other effects have their own rendering and parameter controls.

## Performance and comfort

Choose Off or a shorter animation if visual feedback is distracting. The historical [renderer benchmarks](/benchmarks/#crossing-effect-rasterization) show significant differences between effects and display resolutions. They measure CPU drawing rather than real cursor handoff timing. If a crossing appears sluggish, disable the effect temporarily and compare the interaction.

The website's desktop illustration visualizes the Glow behavior. The application renders its actual crossing overlay on your desktop.
