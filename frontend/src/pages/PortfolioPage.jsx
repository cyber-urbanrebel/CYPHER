import { useEffect } from 'react';
import PageShell from '../components/PageShell';
import usePortfolioStore from '../stores/portfolioStore';

function PortfolioPage() {
  const { portfolio, loadPortfolio, initSocket } = usePortfolioStore();

  useEffect(() => {
    loadPortfolio();
    initSocket();
  }, [loadPortfolio, initSocket]);

  return (
    <PageShell title="Portfolio">
      <pre className="overflow-auto rounded bg-slate-950 p-3 text-xs">{JSON.stringify(portfolio, null, 2)}</pre>
    </PageShell>
  );
}

export default PortfolioPage;
