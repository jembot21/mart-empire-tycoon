# Session 10

Hero only: both Amber Oven storefronts now stage five real queued customer sprites with coin icons. All 12 shops carry a marker: HOT for the actual double-pay event; STEADY/SLOW for existing queue pressure. No demand or balance rules changed.

The existing slim ledger footprint now itemizes whole purchases at real ticket/level/price/prestige values: Amber Oven $38,180 (includes x2 bonus +$19,136), Night Owl $24,868, Grand Arcade $18,666, Penny Post $6,544, Clover Co. $8,142 = $96,400. Bonus is the difference from non-event purchases, including the economy's per-sale rounding. All five business types are included; lifetime EARNED plaques remain lifetime totals.

The v9 banner, RUSH HOUR pill, red card, layout and street geometry are retained. Browser capture is reserved for the parent session; no Chrome/Chromium capture attempted. Changes remain uncommitted.

Validation: `node ../verify.mjs` passes 14/14; `node verify-session8.mjs` passes. Receipt/bonus and queue membership assertions pass. Pre/post hashes of state plus every Canvas command match for title/play/profit. All 12 demand markers and 10 queue coins are present. Street share remains 60.3%. SVG-only diagnostics: `node preview-session10.mjs 10`; inspected a librsvg rasterization, with no browser involved.
