import { Link } from 'react-router-dom';

const links = [
  ['/', 'Landing'],
  ['/markets', 'Markets'],
  ['/portfolio', 'Portfolio'],
  ['/earn', 'Earn'],
  ['/ai-advisor', 'AI Advisor'],
  ['/wallet', 'Wallet'],
];

function Layout({ children }) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800 bg-slate-900/80 p-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <h1 className="text-xl font-bold text-emerald-400">CYPHER</h1>
          <nav className="flex gap-4 text-sm">
            {links.map(([to, label]) => (
              <Link key={to} to={to} className="hover:text-emerald-300">{label}</Link>
            ))}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-7xl p-4">{children}</main>
    </div>
  );
}

export default Layout;
