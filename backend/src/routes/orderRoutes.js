const express = require('express');
const Joi = require('joi');
const authMiddleware = require('../middleware/auth');
const validate = require('../middleware/validate');
const { createOrder, matchOrders, cancelOrder } = require('../services/tradingEngine');

const router = express.Router();

const orderSchema = Joi.object({
  pair: Joi.string().uppercase().required(),
  type: Joi.string().valid('market', 'limit', 'stop-limit').required(),
  side: Joi.string().valid('buy', 'sell').required(),
  price: Joi.number().positive().allow(0),
  quantity: Joi.number().positive().required(),
  stopPrice: Joi.number().positive().optional(),
});

router.post('/orders', authMiddleware, validate(orderSchema), (req, res) => {
  try {
    const order = createOrder({ userId: req.user.id, ...req.body });
    const fills = matchOrders(order.pair, req.app.get('emitFill'));
    return res.status(201).json({ order, fills });
  } catch (error) {
    return res.status(error.code || 500).json({ message: error.message });
  }
});

router.delete('/orders/:id', authMiddleware, (req, res) => {
  const pair = String(req.query.pair || 'BTCUSDT').toUpperCase();
  const order = cancelOrder(pair, req.params.id);
  if (!order) return res.status(404).json({ message: 'Order not found' });
  return res.json({ order });
});

module.exports = router;
