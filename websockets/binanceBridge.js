const env = require('../backend/src/config/env');

const safeParse = (raw) => {
  try {
    return JSON.parse(raw);
  } catch (_err) {
    return null;
  }
};

const startBinanceBridge = async (io) => {
  if (typeof WebSocket === 'undefined') {
    return;
  }

  const streams = ['btcusdt@ticker', 'ethusdt@ticker', 'solusdt@ticker'].join('/');
  const ws = new WebSocket(`${env.binanceWsUrl}/${streams}`);

  ws.addEventListener('message', (event) => {
    const payload = safeParse(event.data);
    const data = payload?.data || payload;
    if (!data?.s || !data?.c) return;

    io.to(`ticker:${data.s}`).emit('ticker:update', {
      pair: data.s,
      price: Number(data.c),
      change: Number(data.P || 0),
      volume: Number(data.v || 0),
    });
  });

  ws.addEventListener('error', () => {
    io.emit('ticker:update', { pair: 'BTCUSDT', price: 65000, change: 0, volume: 0 });
  });
};

module.exports = { startBinanceBridge };
