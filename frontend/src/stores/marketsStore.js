import { create } from 'zustand';
import api from '../lib/api';
import socket from '../lib/socket';

const useMarketsStore = create((set, get) => ({
  markets: [],
  activePair: 'BTCUSDT',
  orderbook: { bids: [], asks: [] },
  async loadMarkets(search = '') {
    const { data } = await api.get('/markets', { params: { search } });
    set({ markets: data });
    return data;
  },
  setActivePair(pair) {
    set({ activePair: pair });
    socket.emit('subscribe:ticker', { pair });
    socket.emit('subscribe:orderbook', { pair });
  },
  initSocket() {
    socket.on('orderbook:update', (payload) => {
      set({ orderbook: payload });
    });
    socket.on('ticker:update', ({ pair, price }) => {
      const markets = get().markets.map((market) => market.pair === pair ? { ...market, price } : market);
      set({ markets });
    });
  },
}));

export default useMarketsStore;
