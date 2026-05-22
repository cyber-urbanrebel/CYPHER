const mongoose = require('mongoose');

const marketDataSchema = new mongoose.Schema({
  pair: String,
  interval: String,
  open: Number,
  high: Number,
  low: Number,
  close: Number,
  volume: Number,
  openTime: Date,
  closeTime: Date,
}, { timestamps: true });

const orderBookSnapshotSchema = new mongoose.Schema({
  pair: String,
  bids: [[Number]],
  asks: [[Number]],
  timestamp: Date,
}, { timestamps: true });

const tradeHistorySchema = new mongoose.Schema({
  pair: String,
  price: Number,
  quantity: Number,
  side: String,
  time: Date,
}, { timestamps: true });

const copyTradingProfileSchema = new mongoose.Schema({
  userId: String,
  displayName: String,
  strategy: String,
  roi30d: Number,
  followers: Number,
}, { timestamps: true });

const moodIndexDataSchema = new mongoose.Schema({
  score: Number,
  sentiment: String,
  source: String,
  measuredAt: Date,
}, { timestamps: true });

const greenScoreDataSchema = new mongoose.Schema({
  score: Number,
  grade: String,
  methodology: String,
  measuredAt: Date,
}, { timestamps: true });

module.exports = {
  MarketData: mongoose.model('market_data', marketDataSchema),
  OrderBookSnapshot: mongoose.model('order_book_snapshots', orderBookSnapshotSchema),
  TradeHistory: mongoose.model('trade_history', tradeHistorySchema),
  CopyTradingProfile: mongoose.model('copy_trading_profiles', copyTradingProfileSchema),
  MoodIndexData: mongoose.model('mood_index_data', moodIndexDataSchema),
  GreenScoreData: mongoose.model('green_score_data', greenScoreDataSchema),
};
