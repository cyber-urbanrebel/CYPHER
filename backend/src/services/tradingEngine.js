const orderBooks = new Map();
const balances = new Map();
const trades = [];
let nextOrderId = 1;

const defaultMarketPrice = new Map([
  ['BTCUSDT', 65000],
  ['ETHUSDT', 3200],
]);

const ensurePairBook = (pair) => {
  if (!orderBooks.has(pair)) {
    orderBooks.set(pair, { bids: [], asks: [] });
  }
  return orderBooks.get(pair);
};

const getUserBalances = (userId) => {
  if (!balances.has(userId)) {
    balances.set(userId, {
      USDT: { available: 100000, locked: 0 },
      BTC: { available: 10, locked: 0 },
      ETH: { available: 100, locked: 0 },
    });
  }
  return balances.get(userId);
};

const lockBalanceForOrder = (userId, order) => {
  const userBalance = getUserBalances(userId);
  const [base, quote] = order.pair.split('USDT')[0] ? [order.pair.replace('USDT', ''), 'USDT'] : ['BTC', 'USDT'];

  if (order.side === 'buy') {
    const reserve = order.type === 'market' ? defaultMarketPrice.get(order.pair) * order.quantity : order.price * order.quantity;
    if ((userBalance[quote]?.available || 0) < reserve) {
      const error = new Error('Insufficient quote balance');
      error.code = 400;
      throw error;
    }
    userBalance[quote].available -= reserve;
    userBalance[quote].locked += reserve;
  } else {
    if ((userBalance[base]?.available || 0) < order.quantity) {
      const error = new Error('Insufficient base balance');
      error.code = 400;
      throw error;
    }
    userBalance[base].available -= order.quantity;
    userBalance[base].locked += order.quantity;
  }
};

const sortBook = (book) => {
  book.bids.sort((a, b) => (b.price - a.price) || (a.createdAt - b.createdAt));
  book.asks.sort((a, b) => (a.price - b.price) || (a.createdAt - b.createdAt));
};

const createOrder = ({ userId, pair, type, side, price = 0, quantity, stopPrice }) => {
  const order = {
    id: String(nextOrderId++),
    userId,
    pair,
    type,
    side,
    price: Number(price),
    quantity: Number(quantity),
    remaining: Number(quantity),
    stopPrice: stopPrice ? Number(stopPrice) : null,
    status: type === 'stop-limit' ? 'pending-trigger' : 'open',
    createdAt: Date.now(),
  };

  lockBalanceForOrder(userId, order);
  const book = ensurePairBook(pair);
  if (side === 'buy') book.bids.push(order);
  else book.asks.push(order);
  sortBook(book);
  return order;
};

const isCrossed = (buyOrder, sellOrder) => {
  if (buyOrder.type === 'market' || sellOrder.type === 'market') return true;
  return buyOrder.price >= sellOrder.price;
};

const settleTrade = (buyOrder, sellOrder, price, quantity) => {
  const baseAsset = buyOrder.pair.replace('USDT', '');
  const quoteAsset = 'USDT';

  const buyBalance = getUserBalances(buyOrder.userId);
  const sellBalance = getUserBalances(sellOrder.userId);

  buyBalance[baseAsset] = buyBalance[baseAsset] || { available: 0, locked: 0 };
  sellBalance[quoteAsset] = sellBalance[quoteAsset] || { available: 0, locked: 0 };

  buyBalance[baseAsset].available += quantity;
  const quoteSpent = price * quantity;
  buyBalance[quoteAsset].locked = Math.max(0, buyBalance[quoteAsset].locked - quoteSpent);

  sellBalance[baseAsset].locked = Math.max(0, sellBalance[baseAsset].locked - quantity);
  sellBalance[quoteAsset].available += quoteSpent;

  const trade = {
    id: String(trades.length + 1),
    buyOrderId: buyOrder.id,
    sellOrderId: sellOrder.id,
    pair: buyOrder.pair,
    price,
    quantity,
    executedAt: new Date().toISOString(),
  };
  trades.push(trade);
  return trade;
};

const matchOrders = (pair, emitFill = () => {}) => {
  const book = ensurePairBook(pair);
  sortBook(book);
  const fills = [];

  while (book.bids.length && book.asks.length) {
    const bestBid = book.bids[0];
    const bestAsk = book.asks[0];

    if (bestBid.status === 'pending-trigger' || bestAsk.status === 'pending-trigger') break;
    if (!isCrossed(bestBid, bestAsk)) break;

    const fillQty = Math.min(bestBid.remaining, bestAsk.remaining);
    const fillPrice = bestAsk.type === 'market' ? bestBid.price : bestAsk.price || bestBid.price;

    bestBid.remaining -= fillQty;
    bestAsk.remaining -= fillQty;

    const trade = settleTrade(bestBid, bestAsk, fillPrice, fillQty);
    fills.push(trade);
    emitFill(trade);

    if (bestBid.remaining <= 0) {
      bestBid.status = 'filled';
      book.bids.shift();
    }

    if (bestAsk.remaining <= 0) {
      bestAsk.status = 'filled';
      book.asks.shift();
    }
  }

  return fills;
};

const cancelOrder = (pair, orderId) => {
  const book = ensurePairBook(pair);
  const removeFromSide = (orders) => {
    const idx = orders.findIndex((order) => order.id === orderId);
    if (idx === -1) return null;
    const [order] = orders.splice(idx, 1);
    order.status = 'cancelled';
    return order;
  };

  return removeFromSide(book.bids) || removeFromSide(book.asks);
};

const getOrderBook = (pair) => {
  const book = ensurePairBook(pair);
  return {
    bids: book.bids.map(({ id, price, remaining }) => ({ id, price, quantity: remaining })),
    asks: book.asks.map(({ id, price, remaining }) => ({ id, price, quantity: remaining })),
  };
};

const getPortfolio = (userId) => ({
  balances: getUserBalances(userId),
  pnl: trades.filter((trade) => trade.buyOrderId === String(userId) || trade.sellOrderId === String(userId)).length,
  history: trades.slice(-20),
});

module.exports = {
  createOrder,
  matchOrders,
  cancelOrder,
  getOrderBook,
  getPortfolio,
  getUserBalances,
  trades,
  defaultMarketPrice,
};
