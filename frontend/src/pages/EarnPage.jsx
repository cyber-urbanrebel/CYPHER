import { useQuery } from '@tanstack/react-query';
import api from '../lib/api';
import PageShell from '../components/PageShell';

function EarnPage() {
  const { data = [] } = useQuery({
    queryKey: ['earn-products'],
    queryFn: async () => (await api.get('/earn/products')).data,
  });

  return (
    <PageShell title="Earn">
      {data.map((product) => (
        <article key={product.id} className="rounded border border-slate-800 p-3">
          <p>{product.asset} • {product.type}</p>
          <p className="text-emerald-400">APR {product.apr}%</p>
        </article>
      ))}
    </PageShell>
  );
}

export default EarnPage;
