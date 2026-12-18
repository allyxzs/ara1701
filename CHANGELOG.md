# Changelog

## 1.0.0 — 2026-12-18

- First release: ARA 1701 Football Formation Lab, family 17xx Sport, Game
  & Movement.
- Catalog of 8 formations (4-4-2, 4-3-3, 3-5-2, 4-2-3-1, 5-3-2, 3-4-3,
  4-1-4-1, 4-5-1) plus custom 11-player shapes on a 0–100 pitch.
- Spacing metrics (width, depth, compactness, nearest neighbour, line
  gaps, balance, central/wide share, role counts) and
  compact/width/attack/defence/balance/overall scores with a head-to-head
  verdict.
- CLI: `demo`, `compare <formacoes.json>`, `grafico`, `serve`,
  `--version`.
- Local API on 127.0.0.1:17010 (`/api/health`, `/api/demo`,
  `/api/formations`, `POST /api/compare`) and a trilingual magnet-board
  page (EN default, PT, ES) with a saved language preference.
- Deterministic demo (4-3-3 vs 3-5-2, 2026-12-18) and chart.
