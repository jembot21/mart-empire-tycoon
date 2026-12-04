# Session 12

Hero-only swap: removed the red demand-event overlay and restored the exact placard drawing from `a748349:game/src/render.js`: “EMBER LANE” and “THE GOLDEN HOUR / A LITTLE STREET, BUILT UP”, with its original position, colors, dimensions and typography.

Demand tags, queues, coin popups, merged evidence strip, header banner, RUSH HOUR pill, HUD, layout and other frames remain unchanged. No gameplay, balance or price changes. Street share remains 60.31% (≥60%).

Validation: `node ../verify.mjs` passes 14/14; exact v8 placard source comparison and `git diff --check` pass. Diff reviewed locally; no independent reviewer used. No Chrome/Chromium capture attempted; parent handles capture. Applied with apply_patch and left uncommitted.
