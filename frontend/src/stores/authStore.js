import { create } from 'zustand';
import api from '../lib/api';

const useAuthStore = create((set) => ({
  user: null,
  token: localStorage.getItem('cypher-access-token') || null,
  async login(email, password) {
    const { data } = await api.post('/auth/login', { email, password });
    localStorage.setItem('cypher-access-token', data.accessToken);
    set({ user: data.user, token: data.accessToken });
    return data;
  },
  async register(email, password) {
    const { data } = await api.post('/auth/register', { email, password });
    return data;
  },
  logout() {
    localStorage.removeItem('cypher-access-token');
    set({ user: null, token: null });
  },
}));

export default useAuthStore;
