import { useQuery } from '@tanstack/react-query';
import api from '../lib/api';
import PageShell from '../components/PageShell';

function ProofOfReservesPage() {
  const { data } = useQuery({ queryKey: ['proof-of-reserves'], queryFn: async () => (await api.get('/proof-of-reserves')).data });

  return (
    <PageShell title="Proof of Reserves">
      <pre className="overflow-auto rounded bg-slate-950 p-3 text-xs">{JSON.stringify(data, null, 2)}</pre>
    </PageShell>
  );
}

export default ProofOfReservesPage;
