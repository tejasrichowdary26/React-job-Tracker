import { useState } from 'react';
import { useJobs } from '../context/JobsContext';
import JobCard from './JobCard';

export default function Column({ stage, jobs, onEdit }) {
  const { dispatch } = useJobs();
  const [over, setOver] = useState(false);
  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setOver(true); }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => {
        e.preventDefault(); setOver(false);
        dispatch({ type: 'move', id: Number(e.dataTransfer.getData('id')), stage: stage.id });
      }}
      className={'w-72 md:w-auto shrink-0 md:shrink rounded-xl bg-cream-200/70 p-2 ' + (over ? 'col-over' : '')}
    >
      <div className="flex items-center gap-2 px-1 pb-2 text-sm font-semibold">
        <span className={'h-2.5 w-2.5 rounded-full ' + stage.color} />
        {stage.label}
        <span className="ml-auto text-xs text-ink-soft">{jobs.length}</span>
      </div>
      <div className="space-y-2 min-h-[60px]">
        {jobs.map((j) => <JobCard key={j.id} job={j} onEdit={onEdit} />)}
      </div>
    </div>
  );
}
