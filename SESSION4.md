# Session 4 — Lantern Lane

Visual and display-name changes on c0fbaa2 only; leave this session uncommitted.

## Look target

- The visible street occupies at least 60% of the 1280 × 720 cover, excluding the opaque staff rail. Geometry is shared with the renderer in `game/src/theme.js`.
- The original headline values, positions and sizes, stock stars, and ONE RULE footer remain intact.
- Penny Post is a brass-trimmed pavilion; Amber Oven has a tall terracotta gable and oval bakery board; Night Owl has a curved roof and crescent medallion; Clover Co. has a sawtooth market roof and clipped sign; Grand Arcade has a stepped Art Deco crown and marquee.
- Every storefront and bottom card uses the same shared brand name. Building types survive as small card tags.
- Peach horizon, plum sky, warm windows and lamps, sage paving, and soft shadows falling down/right read as one dusk setting. Financial panels retain opaque, high-contrast backgrounds.
- Coin popups, queues, every cover shop's EARNED line, LIVE LEDGER, IN DEMAND, all headline metrics, and card price/upkeep/income evidence remain visible.
- At 768px sheet width: all brands can be read, no text clips or overlaps, and the loss-day evidence remains clear.

## Reproduce

`node ../verify.mjs`

`node capture-session4.mjs --round=4a --test`

`python3 ../make_sheet.py screenshots/session-4/round-4a screenshots/session-4/browser-sheet-4a.jpg`

Repeat capture and sheet with `--round=4b` after visual corrections. The wrapper uses the existing parent capture harness in memory and redirects its generated evidence into this repository; no parent tooling is edited. Browser sheets use the `browser-sheet-` prefix to distinguish them from diagnostic sheets.

`node verify-session4.mjs 4c` checks balance, mechanical source, fixture source, original headline/footer drawing, required cover evidence, branding, and visible scene share against c0fbaa2.

## Verification record

- All 14 existing rules/input-handler checks pass with the parent `verify.mjs` unchanged. No assertions needed display-name updates.
- The Session 4 guard passes: every cost/ticket/income, price multiplier, level multiplier, day duration and canvas dimension is identical to c0fbaa2. Buildings/economy/input/shot modules are identical outside string literals. Customers, staff, bootstrap and profit modules are byte-for-byte unchanged.
- Headline and ONE RULE/footer drawing functions are byte-for-byte unchanged. The cover keeps $1,284,560 cash, day 47, $96,400/day, $2,847,300 total, x1.8, stock stars, and 12 / 5 / 15 / 6. All twelve EARNED lines, three queue badges and five coin popups are present.
- Visible street area is `(1280 × 469 − 174 × 256) / (1280 × 720) = 60.306%`. This excludes the opaque rail. The street ends before the ticker/cards/footer, and includes the lamplit pedestrian promenade on the right.
- Three diagnostic rounds (4a, 4b, 4c) were rendered through the existing parent preview/rasterize/sheet tooling and visually inspected at 768px sheet width. Full title, play and loss-day frames were also inspected at 768px. These are diagnostic renders, not browser screenshots.
- 4a found demand text touching the rush badge and cramped card upkeep units. 4b separated those, retained /day upkeep, enlarged card prices, and strengthened warm paving/shadows. The next review found level-1 café/market awnings covering their sign text and two coin popups covering Arcade branding. 4c lowers those awnings and raises the relevant rendered popups; all five brands are readable on shops and cards. Popup values and simulation coordinates are unchanged.
- Final diagnostic sheet: `screenshots/session-4/sheet-4c.jpg`. Raw SVGs, text command positions, rasterized frames and earlier sheets are under `screenshots/session-4/`.
- **Browser capture is blocked, so the mandatory browser screenshot loop is incomplete.** The local server fails with `listen EPERM` on 127.0.0.1:8091. Chromium also aborts on restricted socket operations before it can load a page. Direct browser captures were attempted before and after visual corrections; failure receipts are `capture-round-4a.json` and `capture-round-4c.json`. Browser interaction checks could not run. The four canonical `screenshots/*.jpg` are still the original v3 captures; diagnostic images have deliberately not replaced them.
- To finish browser verification in a permitted environment, run the capture and sheet commands above, inspect the four actual screenshots, then repeat after any corrections. No gameplay changes or permission-setting changes were made to address the capture restriction.
- Changes remain uncommitted.
