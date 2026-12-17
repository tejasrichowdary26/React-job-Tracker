import { STAGES } from '../constants';
import { useJobs } from '../context/JobsContext';

export default function JobCard({ job, onEdit }) {
  const { dispatch } = useJobs();
  return (
    <div
      draggable
      onDragStart={(e) => e.dataTransfer.setData('id', String(job.id))}
      className="pop cursor-grab rounded-lg bg-cream-50 border border-cream-300 p-3 shadow-sm"
    >
      <div className="flex justify-between gap-2">
        <div>
          <div className="font-semibold leading-tight">{job.company}</div>
          <div className="text-sm text-ink-soft">{job.role}</div>
        </div>
        <span className="h-fit text-[10px] rounded-full bg-cream-200 text-accent-dark px-2 py-0.5">{job.type}</span>
      </div>
      {job.notes && <p className="mt-2 text-xs text-ink-soft">{job.notes}</p>}
      <div className="mt-2 flex items-center justify-between text-xs">
        <span className="text-ink-soft">{job.date || 'No date'}</span>
        <span className="space-x-3">
          <button onClick={() => onEdit(job)} className="text-accent">Edit</button>
          <button onClick={() => dispatch({ type: 'delete', id: job.id })} className="text-ink-soft hover:text-accent">Delete</button>
        </span>
      </div>
      <select
        value={job.stage}
        onChange={(e) => dispatch({ type: 'move', id: job.id, stage: e.target.value })}
        className="mt-2 w-full rounded border border-cream-300 bg-transparent text-xs py-1 md:hidden"
        aria-label="Move to stage"
      >
        {STAGES.map((s) => <option key={s.id} value={s.id} className="bg-cream-50 text-ink">{s.label}</option>)}
      </select>
    </div>
  );
}
