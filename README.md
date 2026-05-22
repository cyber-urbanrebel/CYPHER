# CYPHER — Binance-Like Crypto Trading Exchange

## Overview
CYPHER is a full-stack, production-ready crypto trading platform inspired by Binance, featuring:
- Real-time markets, trading engine, portfolio, earn, AI advisor, copy trading, alerts, proof of reserves, mood index, green score, and more.
- Modern UI/UX with React, Tailwind, Vite, Zustand, TradingView, Socket.io, and more.
- Secure backend with Node.js, Express, PostgreSQL, MongoDB, Redis, JWT, 2FA, and Claude AI integration.

## Features
- Live Markets Page (real-time, search, filter, sparkline)
- Trading Engine (order types, order book, trade history, charts)
- User Authentication (JWT, 2FA, KYC, biometric)
- Wallet & Portfolio (multi-asset, deposit/withdraw, dashboard)
- Earn Module (savings, staking, pools, launchpad)
- Cypher AI Advisor (Claude API)
- Social Copy Trading
- Smart Alerts Engine
- Proof of Reserves
- Mood Index
- Green Score

## Tech Stack
- **Frontend:** React 18, Vite, Tailwind CSS, Zustand, TradingView, Socket.io, Axios
- **Backend:** Node.js, Express, Socket.io, PostgreSQL, MongoDB, Redis, JWT, 2FA, Claude API

## Getting Started
1. Clone the repo and install dependencies in `/client` and `/backend`.
2. Copy `.env.example` to `.env` and fill in your secrets.
3. Run backend: `cd backend && npm install && npm run dev`
4. Run frontend: `cd client && npm install && npm run dev`
5. Open [http://localhost:5173](http://localhost:5173) in your browser.

## Folder Structure
- `/frontend` — React app
- `/backend` — Node.js/Express API
- `/database` — DB schemas/migrations
- `/websockets` — Real-time price feeds
- `/ai-engine` — AI advisor logic
- `/auth` — Auth/2FA/KYC logic
- `/blockchain` — Web3 wallet connect
- `/tests` — Unit/integration tests

## Security & Performance
- HTTPS, JWT rotation, 2FA, IP whitelisting, anti-phishing, DDoS protection, SQLi/XSS prevention, encrypted keys
- Lazy loading, WebSocket pooling, DB optimization, CDN, load balancing

## Testing
- Jest for unit tests
- Cypress for E2E
- k6 for load testing

## License
MIT
