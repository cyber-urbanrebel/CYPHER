import { useState } from 'react';
import PageShell from '../components/PageShell';
import useAuthStore from '../stores/authStore';

function RegisterPage() {
  const register = useAuthStore((state) => state.register);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      await register(email, password);
      setStatus('Registered successfully');
    } catch (error) {
      setStatus(error.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <PageShell title="Register">
      <form className="space-y-2" onSubmit={handleSubmit}>
        <input className="w-full rounded bg-slate-800 p-2" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" required />
        <input className="w-full rounded bg-slate-800 p-2" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" required />
        <button className="rounded bg-emerald-500 px-4 py-2 font-semibold text-slate-950" type="submit">Register</button>
      </form>
      <p>{status}</p>
    </PageShell>
  );
}

export default RegisterPage;
