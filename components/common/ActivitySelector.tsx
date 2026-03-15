
import React from 'react';
import { Filter } from 'lucide-react';
import { useActivityContext } from '../../contexts/ActivityContext';
import { useActivities } from '../../hooks/useMockData';

interface ActivitySelectorProps {
  themeColor?: 'indigo' | 'violet' | 'rose' | 'amber' | 'emerald' | 'slate';
}

const ringColors = {
  indigo: 'focus:ring-indigo-500/10',
  violet: 'focus:ring-violet-500/10',
  rose: 'focus:ring-rose-500/10',
  amber: 'focus:ring-amber-500/10',
  emerald: 'focus:ring-emerald-500/10',
  slate: 'focus:ring-slate-500/10',
};

export const ActivitySelector: React.FC<ActivitySelectorProps> = ({ themeColor = 'indigo' }) => {
  const { currentActivityId, setActivityId } = useActivityContext();
  const { data: activities } = useActivities();

  return (
    <div className="flex items-center gap-3 bg-white p-2 rounded-2xl shadow-sm border border-slate-100">
      <div className="flex items-center gap-2 px-3 text-slate-400">
        <Filter size={16} />
        <span className="text-xs font-black uppercase tracking-widest">切换活动</span>
      </div>
      <select 
        value={currentActivityId}
        onChange={(e) => setActivityId(e.target.value)}
        className={`px-4 py-2 bg-slate-50 border-none rounded-xl text-sm font-bold text-slate-700 outline-none min-w-[200px] focus:ring-2 ${ringColors[themeColor]}`}
      >
        {activities.map(act => (
          <option key={act.id} value={act.id}>{act.name}</option>
        ))}
      </select>
    </div>
  );
};
