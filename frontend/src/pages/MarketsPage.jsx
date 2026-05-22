import { useEffect, useState } from 'react';
import MarketSparkline from '../components/MarketSparkline';
import PageShell from '../components/PageShell';
import useMarketsStore from '../stores/marketsStore';

function MarketsPage() {
  const [search, setSearch] = useState('');
  const { markets, loadMarkets } = useMarketsStore();

  useEffect(() => {
    loadMarkets(search);
  }, [search, loadMarkets]);

  return (
    <PageShell title="Markets">
      <input className="w-full rounded bg-slate-800 p-2" placeholder="Search pair" value={search} onChange={(e) => setSearch(e.target.value)} />
      <div className="space-y-3">
        {markets.map((market) => (
          <article key={market.pair} className="grid grid-cols-4 items-center rounded border border-slate-800 p-3">
            <span>{market.pair}</span>
            <span>${market.price.toLocaleString()}</span>
            <span className={market.change >= 0 ? 'text-emerald-400' : 'text-red-400'}>{market.change}%</span>
            <MarketSparkline data={[market.price * 0.93, market.price * 0.95, market.price * 0.97, market.price]} />
          </article>
        ))}
      </div>
    </PageShell>
  );
}

export default MarketsPage;
