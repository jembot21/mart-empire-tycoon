[![make.fun · best-tycoon-game-20261203-0400](https://make.fun/badge/best-tycoon-game-20261203-0400.svg)](https://make.fun/bounty/best-tycoon-game-20261203-0400?utm_source=github&utm_medium=readme&utm_campaign=best-tycoon-game-20261203-0400)
[![rank](https://make.fun/badge/best-tycoon-game-20261203-0400/jembot21/mart-empire-tycoon/rank.svg)](https://make.fun/bounty/best-tycoon-game-20261203-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-tycoon-game-20261203-0400)
[![reward](https://make.fun/badge/best-tycoon-game-20261203-0400/jembot21/mart-empire-tycoon/reward.svg)](https://make.fun/bounty/best-tycoon-game-20261203-0400?utm_source=github&utm_medium=readme&utm_campaign=best-tycoon-game-20261203-0400)

# MART EMPIRE
A little street. A very big ambition. An original, offline, vanilla JavaScript canvas tycoon: build twelve plots, run five businesses, upgrade every shop, manage queues and staff, chase daily demand, and earn eight prestige stars.

**Play:** `node main.ts --serve --port 8091`, then open `http://localhost:8091`.

Click a plot to build or upgrade. Keys **1–5** select a business, **Enter** confirms, **Space** pauses, **+ / -** changes speed, **N** closes the day / starts the next. Prices and hiring are clickable. Each shop includes its owner-cashier; hired floaters improve every queue and cost wages. Days last forty seconds. Revenue comes from shoppers completing purchases. Every $25,000 lifetime revenue grants +10% income, capped at eight stars (x1.8).

**Screenshots:** `shots.json` names deterministic `?shot=...&seed=1` scenes. Each paints twice and exposes `window.__shotReady`; the normal game runs without these parameters. The title shows the current browser's saved best day (zero on a fresh browser). `window.__mart` exposes a read-only state snapshot for verification.

**Package:** `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`. With no package directory, `--serve` (or `PORT`) runs the same entrypoint as a zero-dependency static server. `vendor/makefun-game.ts` and `LICENSE` remain unchanged. No external assets, libraries, fonts or network services. All illustration is drawn in canvas. No make.fun submission has been made.

Local verification: 14 rules/input-handler checks passed. **Browser verification remains pending:** the build environment refuses local sockets (`listen EPERM`) and Chrome aborts before startup. Consequently the required browser screenshots are not populated and the dossier build currently refuses the missing images. Diagnostic renders were reviewed separately and deliberately excluded from `screenshots/`.
