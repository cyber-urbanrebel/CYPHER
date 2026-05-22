function PageShell({ title, children }) {
  return (
    <section className="space-y-4 rounded-lg border border-slate-800 bg-slate-900/60 p-6">
      <h2 className="text-2xl font-semibold">{title}</h2>
      {children}
    </section>
  );
}

export default PageShell;
