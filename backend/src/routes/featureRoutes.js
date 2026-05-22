const express = require('express');
const multer = require('multer');
const authMiddleware = require('../middleware/auth');
const { chatWithAdvisor } = require('../services/aiService');
const { getPortfolio } = require('../services/tradingEngine');
const { listMarkets } = require('../services/marketService');

const router = express.Router();
const upload = multer({ dest: 'backend/uploads/' });

const earnProducts = [
  { id: 'earn-btc-flex', asset: 'BTC', apr: 3.6, type: 'flexible' },
  { id: 'earn-eth-lock-30', asset: 'ETH', apr: 5.4, type: 'locked-30d' },
];
const earnSubscriptions = [];
const alerts = [];
const followedTraders = [];

router.get('/earn/products', (_req, res) => res.json(earnProducts));

router.post('/earn/subscribe', authMiddleware, (req, res) => {
  const item = {
    userId: req.user.id,
    productId: req.body.productId,
    amount: Number(req.body.amount || 0),
    startDate: new Date().toISOString(),
  };
  earnSubscriptions.push(item);
  res.status(201).json(item);
});

router.post('/ai/chat', authMiddleware, async (req, res) => {
  const portfolio = getPortfolio(req.user.id);
  const marketData = listMarkets({});
  const response = await chatWithAdvisor({
    message: req.body.message,
    portfolio,
    marketData,
  });
  res.json(response);
});

router.get('/copy-trading/traders', (_req, res) => {
  res.json([
    { id: 1, name: 'AlphaSniper', roi30d: 12.4 },
    { id: 2, name: 'DeltaHedge', roi30d: 8.1 },
  ]);
});

router.post('/copy-trading/follow', authMiddleware, (req, res) => {
  const follow = {
    userId: req.user.id,
    traderId: req.body.traderId,
    allocation: Number(req.body.allocation || 0),
  };
  followedTraders.push(follow);
  res.status(201).json(follow);
});

router.post('/alerts', authMiddleware, (req, res) => {
  const alert = {
    id: alerts.length + 1,
    userId: req.user.id,
    pair: req.body.pair,
    condition: req.body.condition,
    value: Number(req.body.value),
    triggered: false,
  };
  alerts.push(alert);
  res.status(201).json(alert);
});

router.get('/proof-of-reserves', (_req, res) => {
  res.json({
    timestamp: new Date().toISOString(),
    assets: {
      BTC: { liabilities: 1250, reserves: 1320 },
      ETH: { liabilities: 7890, reserves: 8100 },
      USDT: { liabilities: 50210000, reserves: 51982000 },
    },
  });
});

router.get('/mood-index', (_req, res) => {
  res.json({ score: 64, sentiment: 'greed', updatedAt: new Date().toISOString() });
});

router.get('/green-score', (_req, res) => {
  res.json({ score: 72, grade: 'B', updatedAt: new Date().toISOString() });
});

router.get('/kyc/status', authMiddleware, (_req, res) => {
  res.json({ status: 'pending_review' });
});

router.post('/kyc/upload', authMiddleware, upload.single('document'), (req, res) => {
  res.status(201).json({
    filename: req.file?.filename,
    originalname: req.file?.originalname,
    status: 'uploaded',
  });
});

module.exports = router;
