import { useState } from 'react';
import api from '../lib/api';
import PageShell from '../components/PageShell';

function AIAdvisorPage() {
  const [message, setMessage] = useState('');
  const [response, setResponse] = useState('');

  const askAdvisor = async (event) => {
    event.preventDefault();
    const { data } = await api.post('/ai/chat', { message });
    setResponse(data.content);
  };

  return (
    <PageShell title="AI Advisor">
      <form className="space-y-2" onSubmit={askAdvisor}>
        <textarea className="w-full rounded bg-slate-800 p-2" rows="5" value={message} onChange={(e) => setMessage(e.target.value)} />
        <button className="rounded bg-violet-500 px-4 py-2 font-semibold" type="submit">Ask Claude</button>
      </form>
      <pre className="rounded bg-slate-950 p-3 text-sm">{response}</pre>
    </PageShell>
  );
}

export default AIAdvisorPage;
