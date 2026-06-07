# Smart Finance Hub

Smart Finance Hub is a full-stack finance platform scaffold built with Next.js, TypeScript, Tailwind CSS, and Prisma-ready data models. It includes a user dashboard, stock explorer, finance news, currency tools, crypto tracking, alerts, calculators, and an admin overview.

## Included modules

- User foundation: profile, preferences, watchlist, theme toggle, auth screens
- Stock market module: overview, symbol detail, top movers, sector performance, compare view, trend signals
- Finance news: categorized feed, impact tags, related stocks
- Currency converter: live-ready structure, favorites, historical trend cards
- Crypto tracker: live-ready cards, trend and market cap
- Dashboard hub: watchlist performance, market status, smart recommendations
- Alerts: price and news alert UI with browser notification hooks
- Financial tools: EMI, SIP, and investment calculators
- Admin panel: platform metrics and API health overview

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Prisma schema for persistence
- Mock/live-ready service adapters

## Quick start

```bash
npm install
copy .env.example .env
npm run prisma:generate
npm run dev
```

## API strategy

The app works immediately in demo mode using curated mock data. Set `NEXT_PUBLIC_DEMO_MODE=false` and add API keys to start wiring live data providers through the service layer in `lib/services/finance-service.ts`.

## Key folders

- `app/`: routes, pages, API handlers
- `components/`: reusable UI building blocks
- `lib/data/`: mock data
- `lib/services/`: business logic and provider adapters
- `prisma/`: schema for users, preferences, alerts, watchlists
