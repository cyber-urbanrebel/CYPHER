import { create } from 'zustand';
import api from '../lib/api';
import socket from '../lib/socket';

const usePortfolioStore = create((set) => ({
  portfolio: { balances: {}, pnl: 0, history: [] },
  async loadPortfolio() {
    const { data } = await api.get('/portfolio');
    set({ portfolio: data });
  },
  initSocket() {
    socket.on('portfolio:update', (payload) => {
      set({ portfolio: payload });
    });
  },
}));

export default usePortfolioStore;
