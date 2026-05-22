# CYPHER

CYPHER is a full-stack Binance-like crypto exchange with React + Vite frontend and Node.js + Express backend.

## Repository Structure

```
/cypher
├── /frontend
├── /backend
├── /database
├── /websockets
├── /ai-engine
├── /auth
├── /blockchain
└── /tests
```

## Startup

### Backend
```bash
cd backend
npm install
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

## Features Included

- React 18 + Vite + Tailwind frontend pages for markets/trading/portfolio/earn/AI/alerts/auth/KYC/wallet/proof/mood/green score
- Express REST API routes for auth, markets, orderbook, orders, portfolio, wallet, earn, AI chat, copy trading, alerts, reserves, mood, green score, KYC
- Trading engine with price-time priority matching for market/limit/stop-limit order acceptance
- Socket.io events for ticker/orderbook/trades/portfolio/alerts and Binance websocket bridge support
- PostgreSQL and MongoDB schema definitions plus Redis key plan
- JWT + 2FA + KYC upload flow with rate limiting, CORS whitelist, helmet, joi validation, and request sanitization
- Blockchain helper for deposit verification and frontend wallet connect (MetaMask + WalletConnect)
- Jest unit tests, Cypress E2E spec, and k6 load test scaffold
