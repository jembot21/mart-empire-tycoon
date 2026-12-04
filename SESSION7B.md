# Session 7B — horizontal, fully dressed Ember Lane

Rendering-only changes on top of the current uncommitted sessions 5 and 6. The street is level and horizontal, with shallow oblique depth, a continuous full-width paving slab, two shop rows, generous gaps dressed with trees, market stalls, benches, flower beds, a fountain, carts and lamps. Empty buildable plots are presented as planted market gardens. The title's miniature street uses the same new streetscape; dusk palette, **EMBER LANE**, and its subtitle remain in place.

The storefront, telemetry, demand strip, side and detail panels, action controls, bottom cards, ledger, and loss dossier are unchanged. The simulation modules and all fourteen logic tests are unchanged. `game/src/iso.js` adapts only the rendering projection for plots and customers; `game/src/theme.js` supplies its geometry constants; `game/src/render.js` draws the new presentation.

## Verification

- `node ../verify.mjs`: **14/14 logic tests pass**.
- `node verify-session5.mjs`: render-boundary checks pass, including unchanged simulation/HUD functions, no state mutation, all 24 plot targets, and vertical coin-pop rises.
- `git diff --check`: clean. Case-insensitive `game/src` search for `lantern`: no matches.
- Diagnostic SVG previews were rasterized to `screenshots/session-7/previews-7b/` and inspected at 1280×720. They are review aids, not browser captures.

## Browser captures blocked in this sandbox

`node capture-session7.mjs --round=7b` failed before capture with **Chrome failed to start**; zero browser screenshots were captured. The canonical screenshots were not regenerated. From the parent environment, run:

```text
node capture-session7.mjs --round=7b --test
```

Then inspect all four canonical 1280×720 JPEGs at full size, confirming each is at most 256 KiB, text is clear and unclipped, the street has no bare-ground gaps, and the staged figures remain exact. The harness also runs the live browser interaction checks and records its receipt under `screenshots/session-7/`.
