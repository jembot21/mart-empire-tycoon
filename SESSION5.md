# Session 5 — isometric street rebuild

Base: `cb0f470` (`v4-flat`). Changes intentionally remain uncommitted.

## Rendering contract

- A shared 2:1 projection maps the unchanged four-by-three simulation grid onto a raised plaza. Tile vectors are (112, 56) and (-112, 56); the island has an 18px stone side wall, paved tiles and raised plot kerbs. Play uses a uniform .84 scale so the projection ratio stays exact.
- Each building has two shaded walls, a roof and face-aligned lettering/striped awnings. Penny Post retains its tented brass pavilion, Amber Oven its terracotta gable/chimney, Night Owl its barrel roof/crescent, Clover Co. its northlight teeth, and Grand Arcade its stepped Deco crown. Every shop has lit return windows, a level badge and an EARNED line.
- Buildings, people, lamps and trees share a single painter sorted by world u+v, with u as the tie-breaker. Buildings use their nearest ground corner; people use their feet. The constant building offset preserves strict plot diagonal order and prevents walkers behind buildings painting over roofs.
- Customer positions are projected from their original lanes. No customer state or movement rule changes. Popup anchors are projected once from their originating plot; the economy's existing animation remains a vertical screen-space rise. Queue cards remain at front corners and draw above people/foliage.
- Shadows are ground-plane polygons clipped to the island. The original theme palette remains warm dusk: plum/peach sky, sage paving, gold lamp pools and warm windows.
- The title layout is preserved with an isometric vignette inside its existing inset. Profit rendering is untouched. The selected-building panel and all its values/buttons are untouched.
- All five cover cards now have separate sale/upkeep rows. Regular build cards also use distinct sale/upkeep baselines (618px and 635px), separate from the purchase price and income.

## Verification

- `node ../verify.mjs`: **14/14 pass**, unchanged test source.
- `node verify-session5.mjs`: passes. Nine simulation/configuration/fixture modules are byte-identical to cb0f470. Four HUD drawing functions (top, demand, side, footer) are byte-identical. All four frame renderers leave staged state unchanged; 24 projected plot centres select their own plot; twelve popup paths retain a fixed screen x while rising 19px over one second.
- `git diff --check`: clean.
- Three diagnostic render rounds: `screenshots/session-5/previews-5a`, `previews-5b`, `previews-5c`. These are SVG-adapter renders, **not browser screenshots**. Sheets reviewed at 768px in rounds 5a and 5c. Full 1280x720 cover reviewed in 5a; full cover/title/play/profit and an additional ordinary-build-card state reviewed in 5b. Final title/card corrections reviewed at full resolution in 5c, alongside the final sheet.
- 5a review found walkers over roofs, roof prisms erroneously extending to the ground, and foliage obscuring queue badges. 5b uses front-corner depth anchors, roof volumes with actual elevated bases, and an overlay pass for queue cards. 5c clips shadows to the ground, lowers the title vignette enough to expose the bakery roof, and fixes diagnostic-only card staging to call the fixture once. All sale/upkeep pairs have clear vertical separation on the full-resolution cover and ordinary-card render.
- Final diagnostics: `screenshots/session-5/previews-5c/sheet.jpg`, `cover.png`, `title.png`, `play.png`, `profit.png`, `cards.png`. No diagnostic render was copied to a canonical screenshot filename.
- Motion has been checked through projection/state assertions and still frames only; live browser motion/input remains unverified. No independent agent review was available in this session.

## Browser capture blocked — parent action required

Both required attempts (`--round=5a --test` and `--round=5b --test`) failed before Chromium could open a page, with zero successful browser captures. Receipts are `screenshots/session-5/capture-round-5a.json` and `capture-round-5b.json`.

Direct server reproduction: `node serve.ts --port 8091` fails with `listen EPERM: operation not permitted 127.0.0.1:8091`.

Direct Chromium reproduction with a writable profile under /tmp fails with `third_party/crashpad/crashpad/util/linux/socket.cc:45: setsockopt: Operation not permitted (1)` (exit 133).

The canonical `screenshots/1-cover.jpg`, `2-title.jpg`, `3-play.jpg`, and `4-profit.jpg` are therefore unchanged older screenshots. Their regeneration and browser review loop are **incomplete**, as allowed by the user's sandbox fallback. The capture wrapper is ready for an unrestricted parent environment and preserves 1280x720, the existing filenames, JPEG quality 82, and the <=256 KiB size gate. It adjusts the browser playtest's first plot click to the projected coordinate; other interaction checks remain unchanged.

Run outside this sandbox:

1. `node capture-session5.mjs --round=5d --test`
2. `python3 ../make_sheet.py screenshots/session-5/round-5d screenshots/session-5/browser-sheet-5d.jpg`
3. Inspect that 768px sheet **and all four full-resolution canonical screenshots**, checking painter order, signs, popups, queues, card micro-labels and the loss dossier.
4. Repeat capture/review with `--round=5e --test` (and its sheet) after any needed corrections.

To regenerate diagnostics: `node preview-session5.mjs 5c`, then `python3 ../rasterize.py screenshots/session-5/previews-5c`. Diagnostics do not satisfy browser capture verification.
