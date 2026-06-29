# Stock Market Intelligence UI

Frontend-only Next.js application for an AI-powered stock market intelligence system.

## Setup

1. Run npm install
2. Copy .env.example to .env.local
3. Run npm run dev

Set NEXT_PUBLIC_API_BASE_URL to your backend host, for example:

NEXT_PUBLIC_API_BASE_URL=https://api.example.com
NEXT_PUBLIC_ANALYSIS_ENDPOINT=/analyze

The frontend sends POST { ticker, text } to NEXT_PUBLIC_API_BASE_URL plus NEXT_PUBLIC_ANALYSIS_ENDPOINT. If no API base URL is configured, the app uses realistic sample data so the interface can be reviewed locally.

## Routes

- / search and analysis entry
- /analysis/[ticker] full intelligence dashboard
- /compare side-by-side comparison for up to three tickers
