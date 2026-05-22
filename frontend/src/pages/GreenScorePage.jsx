import { useQuery } from '@tanstack/react-query';
import api from '../lib/api';
import PageShell from '../components/PageShell';

function GreenScorePage() {
  const { data } = useQuery({ queryKey: ['green-score'], queryFn: async () => (await api.get('/green-score')).data });

  return (
    <PageShell title="Green Score">
      <p>Score: <span className="text-emerald-400">{data?.score ?? '--'}</span></p>
      <p>Grade: {data?.grade ?? '--'}</p>
    </PageShell>
  );
}

export default GreenScorePage;
