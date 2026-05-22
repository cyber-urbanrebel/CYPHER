import { useQuery } from '@tanstack/react-query';
import api from '../lib/api';
import PageShell from '../components/PageShell';

function CopyTradingPage() {
  const { data = [] } = useQuery({
    queryKey: ['copy-traders'],
    queryFn: async () => (await api.get('/copy-trading/traders')).data,
  });

  return (
    <PageShell title="Copy Trading">
      {data.map((trader) => (
        <article key={trader.id} className="rounded border border-slate-800 p-3">
          <p>{trader.name}</p>
          <p className="text-emerald-400">30d ROI: {trader.roi30d}%</p>
        </article>
      ))}
    </PageShell>
  );
}

export default CopyTradingPage;
