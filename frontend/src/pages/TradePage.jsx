import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import CandlestickChart from '../components/CandlestickChart';
import PageShell from '../components/PageShell';
import api from '../lib/api';
import useMarketsStore from '../stores/marketsStore';

function TradePage() {
  const { pair = 'BTCUSDT' } = useParams();
  const [order, setOrder] = useState({ type: 'limit', side: 'buy', price: 65000, quantity: 0.01 });
  const [status, setStatus] = useState('');
  const { orderbook, setActivePair, initSocket } = useMarketsStore();

  useEffect(() => {
    setActivePair(pair);
    initSocket();
  }, [pair, setActivePair, initSocket]);

  const submitOrder = async (event) => {
    event.preventDefault();
    try {
      await api.post('/orders', { ...order, pair: pair.toUpperCase() });
      setStatus('Order placed');
    } catch (error) {
      setStatus(error.response?.data?.message || 'Order failed');
    }
  };

  return (
    <PageShell title={`Trade ${pair}`}>
      <CandlestickChart />
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded border border-slate-800 p-4">
          <h3 className="mb-2 font-semibold">Order Book</h3>
          <p>Bids: {orderbook.bids.length}</p>
          <p>Asks: {orderbook.asks.length}</p>
        </div>
        <form onSubmit={submitOrder} className="space-y-2 rounded border border-slate-800 p-4">
          <select className="w-full rounded bg-slate-800 p-2" value={order.type} onChange={(e) => setOrder({ ...order, type: e.target.value })}>
            <option value="market">Market</option>
            <option value="limit">Limit</option>
            <option value="stop-limit">Stop-Limit</option>
          </select>
          <select className="w-full rounded bg-slate-800 p-2" value={order.side} onChange={(e) => setOrder({ ...order, side: e.target.value })}>
            <option value="buy">Buy</option>
            <option value="sell">Sell</option>
          </select>
          <input className="w-full rounded bg-slate-800 p-2" type="number" value={order.price} onChange={(e) => setOrder({ ...order, price: Number(e.target.value) })} />
          <input className="w-full rounded bg-slate-800 p-2" type="number" step="0.0001" value={order.quantity} onChange={(e) => setOrder({ ...order, quantity: Number(e.target.value) })} />
          <button className="w-full rounded bg-emerald-500 p-2 font-semibold text-slate-950" type="submit">Submit</button>
          <p className="text-sm text-slate-300">{status}</p>
        </form>
      </div>
    </PageShell>
  );
}

export default TradePage;
