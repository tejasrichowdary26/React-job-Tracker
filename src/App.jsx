import { useState, useEffect, useMemo } from 'react';
import { STAGES, TYPES } from './constants';
import { useJobs } from './context/JobsContext';
import Stats from './components/Stats';
import Column from './components/Column';
import JobModal from './components/JobModal';

export default function App() {
  const { jobs } = useJobs();
  const [query, setQuery] = useState('');
  const [type, setType] = useState('All');
  const [modal, setModal] = useState(null); // null | 'new' | job
  const [theme, setTheme] = useState(document.documentElement.dataset.theme || 'cream');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('jt-theme', theme); } catch (e) {}
  }, [theme]);

  const filtered = useMemo(() => jobs.filter((j) =>
    (type === 'All' || j.type === type) &&
    (j.company + ' ' + j.role).toLowerCase().includes(query.toLowerCase())
  ), [jobs, query, type]);

  return (
    <main className="mx-auto max-w-6xl px-4 py-6">
      <header className="flex items-center justify-between mb-5">
        <h1 className="font-serif text-3xl font-bold">Job<span className="text-accent">Track</span></h1>
        <div className="flex gap-2">
          <button onClick={() => setTheme(theme === 'dark' ? 'cream' : 'dark')} aria-label="Toggle theme" className="rounded-full border border-cream-300 bg-cream-50 px-3 py-1.5 text-sm">{theme === 'dark' ? '☀️ Cream' : '🌙 Dark'}</button>
          <button onClick={() => setModal('new')} className="rounded-full bg-accent hover:bg-accent-dark text-white px-4 py-1.5 text-sm font-medium">+ Add</button>
        </div>
      </header>

      <Stats jobs={jobs} />

      <div className="flex flex-col sm:flex-row gap-2 mb-4">
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search company or role..."
          className="flex-1 rounded-xl border border-cream-300 bg-cream-50 px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-accent" />
        <div className="flex rounded-xl overflow-hidden border border-cream-300 text-sm">
          {['All', ...TYPES].map((t) => (
            <button key={t} onClick={() => setType(t)} className={'flex-1 px-3 py-2 ' + (type === t ? 'bg-accent text-white' : 'bg-cream-50')}>{t}</button>
          ))}
        </div>
      </div>

      <div className="flex gap-3 overflow-x-auto pb-3 md:grid md:grid-cols-5 md:overflow-visible">
        {STAGES.map((s) => (
          <Column key={s.id} stage={s} jobs={filtered.filter((j) => j.stage === s.id)} onEdit={setModal} />
        ))}
      </div>

      {modal && <JobModal job={modal === 'new' ? null : modal} onClose={() => setModal(null)} />}
    </main>
  );
}
