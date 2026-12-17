import { useState } from 'react';
import { STAGES, TYPES } from '../constants';
import { useJobs } from '../context/JobsContext';

export default function JobModal({ job, onClose }) {
  const { dispatch } = useJobs();
  const [f, setF] = useState(job || { company: '', role: '', type: 'Product', stage: 'wishlist', date: '', notes: '' });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const save = () => {
    if (!f.company.trim() || !f.role.trim()) return;
    dispatch({ type: job ? 'update' : 'add', job: f });
    onClose();
  };
  const input = 'w-full rounded-lg border border-cream-300 bg-cream-50 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-accent';
  return (
    <div className="fixed inset-0 z-20 flex items-end sm:items-center justify-center bg-black/50 p-3" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} className="pop w-full max-w-md rounded-2xl bg-cream-50 p-5 space-y-3">
        <h2 className="font-serif text-xl font-bold">{job ? 'Edit application' : 'New application'}</h2>
        <input className={input} placeholder="Company" value={f.company} onChange={set('company')} />
        <input className={input} placeholder="Role" value={f.role} onChange={set('role')} />
        <div className="grid grid-cols-2 gap-2">
          <select className={input} value={f.type} onChange={set('type')}>{TYPES.map((t) => <option key={t}>{t}</option>)}</select>
          <select className={input} value={f.stage} onChange={set('stage')}>{STAGES.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}</select>
        </div>
        <input type="date" className={input} value={f.date} onChange={set('date')} />
        <textarea rows="2" className={input} placeholder="Notes" value={f.notes} onChange={set('notes')} />
        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="rounded-lg px-4 py-2 text-sm">Cancel</button>
          <button onClick={save} className="rounded-lg bg-accent hover:bg-accent-dark text-white px-4 py-2 text-sm font-medium">Save</button>
        </div>
      </div>
    </div>
  );
}
