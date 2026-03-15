
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, Eye, Edit, Trash2, Target, Zap } from 'lucide-react';
import { useActivities } from '../../hooks/useMockData';
import { StatusBadge } from '../../components/common/StatusBadge';

export const ActivityList: React.FC = () => {
  const { data: activities } = useActivities();

  return (
    <div className="space-y-6 w-full">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="text-2xl font-bold text-slate-800 tracking-tight">活动管理</h3>
          <p className="text-slate-400 text-sm">策划并配置您的步行挑战活动</p>
        </div>
        <Link 
          to="/activity/create" 
          className="bg-indigo-600 text-white px-6 py-3 rounded-2xl flex items-center gap-2 hover:bg-indigo-700 hover:scale-[1.02] transition-all shadow-xl shadow-indigo-100 font-black"
        >
          <Plus size={20} />
          策划新活动
        </Link>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-50 bg-white flex items-center gap-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
            <input 
              type="text" 
              placeholder="快速搜索活动名称..." 
              className="w-full pl-12 pr-4 py-3 bg-slate-50 border-none rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/10 transition-all"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 text-slate-400 text-[10px] uppercase tracking-widest font-black">
                <th className="px-8 py-5">活动信息 (Name & Rules)</th>
                <th className="px-8 py-5">时间周期</th>
                <th className="px-8 py-5">挑战目标</th>
                <th className="px-8 py-5">状态</th>
                <th className="px-8 py-5 text-right">管理操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {activities.map((activity) => {
                return (
                  <tr key={activity.id} className="hover:bg-slate-50/40 transition-colors group">
                    <td className="px-8 py-6">
                      <div className="max-w-md">
                        <p className="font-bold text-slate-700 text-lg group-hover:text-indigo-600 transition-colors">{activity.name}</p>
                        <p className="text-xs text-slate-400 mt-1 line-clamp-1">{activity.ruleDesc}</p>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="text-sm font-medium text-slate-600">
                        <div className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full"></span>
                          {activity.startTime}
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="w-1.5 h-1.5 bg-rose-400 rounded-full"></span>
                          {activity.endTime}
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-1.5 text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-lg w-fit">
                          <Target size={12} />
                          <span className="text-[10px] font-black">{activity.stepTarget.toLocaleString()} 步</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-amber-600 bg-amber-50 px-2 py-0.5 rounded-lg w-fit">
                          <Zap size={12} />
                          <span className="text-[10px] font-black">{activity.stepsPerKm} 步/km</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <StatusBadge status={activity.status} />
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center justify-end gap-3 transition-opacity">
                        <Link to={`/activity/view/${activity.id}`} className="w-10 h-10 flex items-center justify-center bg-white border border-slate-100 text-indigo-600 rounded-xl hover:bg-indigo-50 transition-all shadow-sm" title="查看详情">
                          <Eye size={18} />
                        </Link>
                        <Link to={`/activity/edit/${activity.id}`} className="w-10 h-10 flex items-center justify-center bg-white border border-slate-100 text-slate-600 rounded-xl hover:bg-slate-50 transition-all shadow-sm" title="编辑">
                          <Edit size={18} />
                        </Link>
                        <button className="w-10 h-10 flex items-center justify-center bg-white border border-slate-100 text-rose-500 rounded-xl hover:bg-rose-50 transition-all shadow-sm" title="删除">
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
