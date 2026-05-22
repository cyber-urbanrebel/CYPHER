const express = require('express');
const authMiddleware = require('../middleware/auth');
const { getPortfolio, getUserBalances } = require('../services/tradingEngine');

const router = express.Router();

router.get('/portfolio', authMiddleware, (req, res) => {
  res.json(getPortfolio(req.user.id));
});

router.post('/wallet/deposit', authMiddleware, (req, res) => {
  const { asset = 'USDT', amount = 0 } = req.body || {};
  const balances = getUserBalances(req.user.id);
  balances[asset] = balances[asset] || { available: 0, locked: 0 };
  balances[asset].available += Number(amount);
  res.status(201).json({ balances });
});

router.post('/wallet/withdraw', authMiddleware, (req, res) => {
  const { asset = 'USDT', amount = 0 } = req.body || {};
  const balances = getUserBalances(req.user.id);
  balances[asset] = balances[asset] || { available: 0, locked: 0 };
  if (balances[asset].available < Number(amount)) {
    return res.status(400).json({ message: 'Insufficient funds' });
  }
  balances[asset].available -= Number(amount);
  return res.status(201).json({ balances });
});

module.exports = router;
