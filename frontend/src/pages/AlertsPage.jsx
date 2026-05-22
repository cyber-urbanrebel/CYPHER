import { useState } from 'react';
import PageShell from '../components/PageShell';
import api from '../lib/api';

function AlertsPage() {
  const [pair, setPair] = useState('BTCUSDT');
  const [condition, setCondition] = useState('price_above');
  const [value, setValue] = useState(70000);
  const [status, setStatus] = useState('');

  const createAlert = async (event) => {
    event.preventDefault();
    await api.post('/alerts', { pair, condition, value });
    setStatus('Alert created');
  };

  return (
    <PageShell title="Alerts">
      <form className="space-y-2" onSubmit={createAlert}>
        <input className="w-full rounded bg-slate-800 p-2" value={pair} onChange={(e) => setPair(e.target.value)} />
        <input className="w-full rounded bg-slate-800 p-2" value={condition} onChange={(e) => setCondition(e.target.value)} />
        <input className="w-full rounded bg-slate-800 p-2" type="number" value={value} onChange={(e) => setValue(Number(e.target.value))} />
        <button className="rounded bg-amber-500 px-4 py-2 font-semibold text-slate-950" type="submit">Create Alert</button>
      </form>
      <p>{status}</p>
    </PageShell>
  );
}

export default AlertsPage;
