# national-stats-brazil

[![MakeFun Bounty](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Desember17-cpu/national-stats-brazil/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Desember17-cpu/national-stats-brazil/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

**Brazil in Numbers** — an independent national statistics portal for Brazil:
212 million people, a $2.19 trillion economy, the Amazon rainforest, and one of
the cleanest electricity grids on Earth. Every figure is real, sourced, and
labelled with its source and year.

## What is inside

- **Home** (`app/index.html`) — 8 headline indicators, population & GDP charts,
  and three stories in the numbers: farming, the Amazon, clean energy.
- **Population** (`app/population.html`) — growth trend 2000–2024 and a sortable,
  filterable table of all 27 states (IBGE Census 2022).
- **Economy** (`app/economy.html`) — GDP & growth charts, world-leading crops
  (soybeans, sugar cane, coffee), and 2024 exports of $337 billion, with tabs.
- **Regions & Amazon** (`app/regions.html`) — five regions, a schematic state map,
  Amazon deforestation 2019–2025 (INPE PRODES), and the 88.2%-renewable
  electricity mix (EPE).
- **Data & Sources** (`app/data.html`) — all six primary sources, methods, and
  notes on rounding and reference years.

## Sources (all figures verified, 2024 unless shown)

| Source | What it provides |
|---|---|
| World Bank, World Development Indicators | Population 212.0M, GDP $2.19T, GDP/capita $10,311, growth 3.4%, life expectancy 76.0, urban 87.9% |
| IBGE (Census 2022, LSPA 2024) | State populations, grain harvest 299.6 Mt |
| FAO FAOSTAT 2024 | Sugar cane 759.7 Mt, soybeans 144.5 Mt, maize 115.0 Mt, coffee 3.39 Mt |
| INPE PRODES 2019–2025 | Amazon deforestation, 5,796 km² in 2025 |
| EPE, Brazilian Energy Balance 2025 | Electricity mix: hydro 55.3%, wind 14.1%, solar 9.3%; renewables 88.2% |
| WTO / Secex 2024 | Exports $337.0 bn, imports $278.0 bn; top products & destinations |

## How to run

No build step, no network, no external fonts — plain static files.

```sh
# Serve the app folder (any static server works)
python3 -m http.server 8000 --directory app
# then open http://localhost:8000/
```

Or just open `app/index.html` directly in a browser.

## How to build the hand-in

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-stats-desember179 node main.ts
```

`main.ts` (Node 22+, standard library only) copies `app/` and `screenshots/`
into the output directory and writes `dossier.json` via the kit's
`vendor/makefun-frontend.ts` helper. Two runs to different directories produce
byte-identical output.

## License

MIT — see `LICENSE`.
