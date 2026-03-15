
import React from 'react';
import { ActivityStatus } from '../../types';

interface StatusBadgeProps {
  status: ActivityStatus;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const getStatusConfig = (status: ActivityStatus) => {
    switch (status) {
      case ActivityStatus.ONGOING:
        return { label: '进行中', class: 'bg-emerald-50 text-emerald-600' };
      case ActivityStatus.FINISHED:
        return { label: '已结束', class: 'bg-slate-100 text-slate-500' };
      case ActivityStatus.NOT_STARTED:
        return { label: '未开始', class: 'bg-amber-50 text-amber-600' };
      default:
        return { label: '未知', class: 'bg-slate-50 text-slate-400' };
    }
  };

  const statusInfo = getStatusConfig(status);

  return (
    <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider ${statusInfo.class}`}>
      {statusInfo.label}
    </span>
  );
};
