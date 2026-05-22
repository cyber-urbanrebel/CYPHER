import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageShell from '../components/PageShell';
import useAuthStore from '../stores/authStore';

function LoginPage() {
  const login = useAuthStore((state) => state.login);
  const [email, setEmail] = useState('demo@cypher.app');
  const [password, setPassword] = useState('demoPassword123');
  const [status, setStatus] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      await login(email, password);
      setStatus('Logged in');
    } catch (error) {
      setStatus(error.response?.data?.message || 'Login failed');
    }
  };

  return (
    <PageShell title="Login">
      <form className="space-y-2" onSubmit={handleSubmit}>
        <input className="w-full rounded bg-slate-800 p-2" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input className="w-full rounded bg-slate-800 p-2" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button className="rounded bg-emerald-500 px-4 py-2 font-semibold text-slate-950" type="submit">Login</button>
      </form>
      <p>{status}</p>
      <Link className="text-sm text-emerald-400" to="/auth/register">Need an account? Register</Link>
    </PageShell>
  );
}

export default LoginPage;
