import { STAGES } from '../constants';

export default function Stats({ jobs }) {
  const total = jobs.length;
  const applied = jobs.filter((j) => j.stage !== 'wishlist').length;
  const interviews = jobs.filter((j) => j.stage === 'interview' || j.stage === 'offer').length;
  const rate = applied ? Math.round((interviews / applied) * 100) : 0;
  const max = Math.max(1, ...STAGES.map((s) => jobs.filter((j) => j.stage === s.id).length));
  const cards = [['Total', total], ['Applied', applied], ['Interviews', interviews], ['Response rate', rate + '%']];
  return (
    <section className="grid gap-3 md:grid-cols-2 mb-5">
      <div className="grid grid-cols-2 gap-3">
        {cards.map(([l, v]) => (
          <div key={l} className="rounded-xl bg-cream-50 border border-cream-300 p-3">
            <div className="text-xs text-ink-soft">{l}</div>
            <div className="text-2xl font-bold">{v}</div>
          </div>
        ))}
      </div>
      <div className="rounded-xl bg-cream-50 border border-cream-300 p-3 space-y-1.5">
        {STAGES.map((s) => {
          const n = jobs.filter((j) => j.stage === s.id).length;
          return (
            <div key={s.id} className="flex items-center gap-2 text-xs">
              <span className="w-16">{s.label}</span>
              <div className="flex-1 h-3 rounded bg-cream-200">
                <div className={'h-3 rounded transition-all ' + s.color} style={{ width: (n / max) * 100 + '%' }} />
              </div>
              <span className="w-4 text-right">{n}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
