# Lottostat

A statistical website for Norsk Tipping lotteries (Lotto, Viking Lotto, Eurojackpot)
plus sports odds (Oddsen). Built with Next.js (App Router) and Chart.js. All lottery
data is fetched client-side from Norsk Tipping's public API and rendered as charts,
tables and prize statistics.

## Getting started

Requirements: Node.js >= 20.9 and [pnpm](https://pnpm.io) 10 (via Corepack):

```sh
corepack enable
corepack prepare pnpm@latest-10 --activate
```

Install and run:

```sh
pnpm install
pnpm dev      # development server on http://localhost:3000
```

Other scripts:

```sh
pnpm build    # production build (static export to ./out in production mode)
pnpm start    # serve the production build
pnpm lint     # eslint
```

## Project layout

```
src/app/            Next.js App Router pages (/, /lotto, /viking, /euro, /oddsen, /about)
src/components/     Shared components (game/GamePage.tsx, lotto/chart.tsx, per-game dashboards)
src/getAPIData.ts   Chunked fetcher for the Norsk Tipping lottery API (15-week chunks)
src/types/          TypeScript types for the API responses
src/styles/         Global stylesheet
```

## Deployment

- **GitHub Pages**: deployed automatically by `.github/workflows/react.yml` on pushes
  to `master`. Static export with `basePath: /lotto` (see `next.config.js`).
- **Docker**: `Dockerfile` builds a Node 22 Alpine image using pnpm.

## The API

Lottery results come from `https://api.norsk-tipping.no/LotteryGameInfo/v2/api/results/{game}`.
Since summer 2023 the API limits each request to a 15-week date range, so
`src/getAPIData.ts` splits long periods into sequential chunks (e.g. 20 years =
~69 requests) and reports progress to the UI. Failed chunks raise an error that the
game pages show as a visible error banner instead of silently rendering partial data.
