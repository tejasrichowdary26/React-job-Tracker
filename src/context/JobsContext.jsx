import { createContext, useContext, useEffect, useReducer } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const seed = [
];

function reducer(state, a) {
  switch (a.type) {
    case 'add': return [{ ...a.job, id: Date.now() }, ...state];
    case 'update': return state.map((j) => (j.id === a.job.id ? a.job : j));
    case 'move': return state.map((j) => (j.id === a.id ? { ...j, stage: a.stage } : j));
    case 'delete': return state.filter((j) => j.id !== a.id);
    default: return state;
  }
}

const JobsContext = createContext();
export function JobsProvider({ children }) {
  const [saved, setSaved] = useLocalStorage('jt-jobs', seed);
  const [jobs, dispatch] = useReducer(reducer, saved);
  useEffect(() => setSaved(jobs), [jobs]);
  return <JobsContext.Provider value={{ jobs, dispatch }}>{children}</JobsContext.Provider>;
}
export const useJobs = () => useContext(JobsContext);
