import { useQuery } from '@tanstack/react-query';
import api from '../lib/api';
import PageShell from '../components/PageShell';

function MoodIndexPage() {
  const { data } = useQuery({ queryKey: ['mood-index'], queryFn: async () => (await api.get('/mood-index')).data });

  return (
    <PageShell title="Mood Index">
      <p>Score: <span className="text-amber-400">{data?.score ?? '--'}</span></p>
      <p>Sentiment: {data?.sentiment ?? '--'}</p>
    </PageShell>
  );
}

export default MoodIndexPage;
