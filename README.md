# StockIQ Dashboard

A Next.js and TypeScript dashboard for StockIQ, an AI-assisted stock analysis platform. It displays the multi-agent backend's output as one analysis view per stock, a side-by-side comparison, and a live recommendation feed.

This repository is the frontend half of **StockIQ**. The analysis itself (LangGraph agents, Gemini, yfinance, and anomaly and manipulation detection) runs in the [StockIQ multi-agent backend](https://github.com/shalkamy1/stock_iq_mutli_agents).

> StockIQ is a learning and research project. Nothing it shows is financial advice.

## Overview

You enter a ticker, or a company name in English or Arabic, and the dashboard asks the backend to run its full agent pipeline. The result is an analysis page with seven sections:

| Section | Contents |
| --- | --- |
| A. Company profile | Name, exchange, sector, industry, country, currency, and description |
| B. Market value | Price, market cap, enterprise value, beta, 52-week range, and average volume |
| C. Fundamentals | P/E, forward P/E, PEG, ROE, debt-to-equity, margins, and a revenue chart (Recharts) |
| D. Technicals | RSI (14), MACD and signal line, and SMA 20/50/200 relative to price |
| E. Sentiment | Overall sentiment score, the number of news items analysed, the top topics, and an interpretation |
| F. Manipulation risk | A risk meter and flags for volume anomaly, price spike, options activity, and insider pattern |
| G. Metadata | Data sources, analysis timestamp, timeframe, extracted keywords, and confidence |

## Key features

- **Stock search and analysis**: the landing page sends a ticker to `POST /api/analyze/full` and opens `/analysis/[ticker]` with the result.
- **Comparison view**: compare up to three tickers side by side on price, market cap, P/E, revenue growth, gross margin, RSI, sentiment, risk score, and confidence. The best value in each row is highlighted.
- **Live feed**: `/dashboard` subscribes to the backend WebSocket (`/api/ws`) and shows each BUY / SELL / HOLD recommendation as a card as the agents publish it.
- **Accounts**: login and registration in a modal, backed by the backend's JWT auth. The session is stored in `localStorage`, and the token is sent as a `Bearer` header with API requests.
- **Offline demo mode**: when no backend URL is configured, the backend cannot be reached, or the backend returns an error, the app uses built-in sample profiles for TSLA, NVDA, MSFT, AMZN, `2222.SR` (Aramco), and `ETEL.CA` (Telecom Egypt), plus a generic fallback. The live feed then streams simulated signals, which you can pause.
- **Client-side caching**: analyses are cached per ticker in `sessionStorage`, and the last 8 searched tickers are kept in `localStorage`.
- **Landing page visuals**: an animated three.js "neural globe" loaded on the client.

## How it connects to the backend

```mermaid
flowchart LR
    U["User"] --> UI["Next.js pages"]
    UI -->|"POST /api/analyze/full"| API["StockIQ FastAPI backend"]
    UI -->|"POST /api/auth/login, /register"| API
    API -->|"WebSocket /api/ws"| LF["Live feed (/dashboard)"]
    API --> AG["LangGraph agents: technical, news, fair value, anomaly, manipulation, risk, supervisor"]
    UI -.->|"no backend or request failed"| SD["Local sample data"]
```

The client calls the backend directly at `NEXT_PUBLIC_API_BASE_URL`. The backend's default CORS settings already allow `http://localhost:3000`. `next.config.mjs` also defines rewrites that forward `/api/*` and `/ws` to the same base URL, which defaults to `http://localhost:8000`.

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | Next.js 14 (App Router), React 18 |
| Language | TypeScript in strict mode |
| Styling | Tailwind CSS 3, PostCSS, Autoprefixer, `clsx` |
| Charts and visuals | Recharts, three.js |
| Icons | lucide-react |
| Quality | ESLint (`eslint-config-next`), `tsc --noEmit` |

## Project structure

```
src/
├── app/                         # Next.js App Router routes
│   ├── page.tsx                 # /                 landing page and search
│   ├── analysis/[ticker]/       # /analysis/:ticker full analysis dashboard
│   ├── compare/                 # /compare          up to three tickers side by side
│   ├── dashboard/               # /dashboard        live WebSocket recommendation feed
│   └── layout.tsx               # Root layout: theme, auth provider, app shell, auth modal
├── features/                    # Feature-scoped UI
│   ├── analysis/                # Analysis page client and section dashboard
│   ├── compare/                 # Comparison table
│   ├── dashboard/               # Live feed, WebSocket client, simulated stream
│   ├── landing/                 # Landing page and three.js globe
│   └── search/                  # Search panel with optional context text
└── shared/
    ├── components/              # App shell, auth modal, metric cards, badges, score rings, skeletons
    ├── context/AuthContext.tsx  # Auth state and modal control
    ├── lib/                     # API client, auth/token helpers, formatters, sample data
    └── types/analysis.ts        # StockAnalysis type, which matches the backend response schema
```

## Getting started

### Prerequisites

- Node.js 18.17 or newer (required by Next.js 14) and npm
- Optional: a running [StockIQ backend](https://github.com/shalkamy1/stock_iq_mutli_agents), by default on `http://localhost:8000`

### Install

```bash
git clone https://github.com/shalkamy1/stockIq.git
cd stockIq
npm install
```

### Environment variables

Copy the template to `.env.local`. All `.env*` files except `.env.example` are git-ignored.

```bash
cp .env.example .env.local
```

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_API_BASE_URL` | Base URL of the StockIQ backend, for example `http://localhost:8000`. Leave it empty to run in demo mode with sample data. |
| `NEXT_PUBLIC_ANALYSIS_ENDPOINT` | Path of the analysis endpoint, appended to the base URL. The client's built-in default is `/api/analyze/full`, the backend route that returns the full dashboard payload. |

**Important:** `.env.example` currently sets `NEXT_PUBLIC_ANALYSIS_ENDPOINT=/analyze`, and the backend has no route at that path. Before you connect a real backend, set the variable to `/api/analyze/full` or remove the line. Otherwise every analysis request fails, and the app quietly falls back to sample data.

### Run

```bash
npm run dev        # development server on http://localhost:3000
npm run build      # production build
npm run start      # serve the production build
```

### Quality checks

```bash
npm run typecheck  # tsc --noEmit
npm run lint       # next lint
```

The repository has no automated test suite yet.

## Routes

| Route | Description |
| --- | --- |
| `/` | Landing page with ticker search |
| `/analysis/[ticker]` | Full intelligence dashboard for one ticker |
| `/compare` | Side-by-side comparison of up to three tickers |
| `/dashboard` | Live BUY / SELL / HOLD feed over WebSocket, with a simulated stream when offline |

## Backend endpoints used

| Method | Path | Used by |
| --- | --- | --- |
| POST | `/api/analyze/full?ticker=...` | Search, analysis page, comparison |
| POST | `/api/auth/register` | Auth modal |
| POST | `/api/auth/login` | Auth modal |
| POST | `/api/auth/logout` | Logout |
| WS | `/api/ws` | Live feed |

## Known limitations

- The on-demand "analyze" box on `/dashboard` builds its card from local sample data. Live backend results reach that page only through the WebSocket.
- The free-text context field in the search panel is sent as `text`, but the backend currently ignores it. The search panel component is also not used on any page yet.
- The dark theme is the only theme. The theme provider has no light mode.
- Demo mode is silent: if the backend errors, the UI shows sample data and no error message.

## Related repository

- **Backend:** [shalkamy1/stock_iq_mutli_agents](https://github.com/shalkamy1/stock_iq_mutli_agents). The FastAPI and LangGraph multi-agent service that produces the analysis, recommendations, and live alerts.

## Author

**Ahmed Shalkamy**

- GitHub: [@shalkamy1](https://github.com/shalkamy1)
- LinkedIn: [ahmed-shalkamy-a58885274](https://linkedin.com/in/ahmed-shalkamy-a58885274)
