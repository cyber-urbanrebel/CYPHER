const { createOrder, matchOrders, getOrderBook } = require('./tradingEngine');

describe('tradingEngine', () => {
  it('matches crossed limit orders by price-time priority', () => {
    createOrder({ userId: 1, pair: 'BTCUSDT', type: 'limit', side: 'sell', price: 60000, quantity: 0.5 });
    createOrder({ userId: 2, pair: 'BTCUSDT', type: 'limit', side: 'buy', price: 61000, quantity: 0.5 });

    const fills = matchOrders('BTCUSDT');
    expect(fills).toHaveLength(1);
    expect(fills[0].price).toBe(60000);

    const book = getOrderBook('BTCUSDT');
    expect(book.bids).toHaveLength(0);
    expect(book.asks).toHaveLength(0);
  });
});
