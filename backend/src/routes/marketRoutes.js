const express = require('express');
const { listMarkets, getMarketByPair } = require('../services/marketService');
const { getOrderBook } = require('../services/tradingEngine');

const router = express.Router();

router.get('/markets', (req, res) => {
  res.json(listMarkets({ search: req.query.search }));
});

router.get('/markets/:pair', (req, res) => {
  const market = getMarketByPair(req.params.pair);
  if (!market) return res.status(404).json({ message: 'Market not found' });
  return res.json(market);
});

router.get('/orderbook/:pair', (req, res) => {
  return res.json(getOrderBook(req.params.pair.toUpperCase()));
});

module.exports = router;
