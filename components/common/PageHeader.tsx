
import React from 'react';

interface PageHeaderProps {
  badgeLabel: string;
  badgeColor?: 'indigo' | 'violet' | 'rose' | 'amber' | 'emerald' | 'slate';
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  action?: React.ReactNode;
}

const badgeStyles = {
  indigo: 'bg-indigo-50 text-indigo-600 border-indigo-100',
  violet: 'bg-violet-50 text-violet-600 border-violet-100',
  rose: 'bg-rose-50 text-rose-600 border-rose-100',
  amber: 'bg-amber-50 text-amber-600 border-amber-100',
  emerald: 'bg-emerald-50 text-emerald-600 border-emerald-100',
  slate: 'bg-slate-100 text-slate-500 border-slate-200',
};

export const PageHeader: React.FC<PageHeaderProps> = ({ 
  badgeLabel, 
  badgeColor = 'indigo', 
  title, 
  subtitle, 
  action 
}) => {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-widest border ${badgeStyles[badgeColor]}`}>
            {badgeLabel}
          </span>
        </div>
        <h3 className="text-3xl font-black text-slate-800 tracking-tight flex items-center gap-3">
          {title}
        </h3>
        {subtitle && <div className="text-slate-400 text-sm font-bold mt-1">{subtitle}</div>}
      </div>

      {action && (
        <div className="flex items-center gap-3">
          {action}
        </div>
      )}
    </div>
  );
};
