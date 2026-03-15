
import React, { useState } from 'react';
import { Search, Flag, User, Footprints, Ruler, Calendar, ExternalLink } from 'lucide-react';
import { useActivityContext } from '../../contexts/ActivityContext';
import { useActivity, useTeams } from '../../hooks/useMockData';
import { PageHeader } from '../../components/common/PageHeader';
import { ActivitySelector } from '../../components/common/ActivitySelector';

export const TeamList: React.FC = () => {
  const { currentActivityId } = useActivityContext();
  const { data: currentActivity } = useActivity(currentActivityId);
  const { data: teams } = useTeams(currentActivityId);
  const [searchTerm, setSearchTerm] = useState('');
  
  const displayTeams = teams.filter(t => {
    const matchesSearch = t.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          t.founderName.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  return (
    <div className="space-y-6">
      <PageHeader
        badgeLabel="Team Monitoring"
        badgeColor="indigo"
        title={
          <>
            {currentActivity?.name || '未选择活动'}
            <span className="text-slate-300 text-sm font-bold">的战队列表</span>
          </>
        }
        subtitle="实时监控各个参赛战队的协作深度与步数贡献"
        action={<ActivitySelector themeColor="indigo" />}
      />

      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-50 bg-white flex items-center gap-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
            <input 
              type="text" 
              placeholder="搜索战队名称或发起人..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-50 border-none rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/10 transition-all font-bold text-slate-700"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                <th className="px-8 py-5">战队信息</th>
                <th className="px-8 py-5">发起人</th>
                <th className="px-8 py-5 text-center">成员数</th>
                <th className="px-8 py-5">总步数</th>
                <th className="px-8 py-5">总里程 (KM)</th>
                <th className="px-8 py-5">创建时间</th>
                <th className="px-8 py-5 text-right">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {displayTeams.map((team) => (
                <tr key={team.id} className="hover:bg-slate-50/60 transition-colors group">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-2xl bg-indigo-50 border border-indigo-100 p-2 shrink-0 group-hover:scale-110 transition-transform shadow-sm">
                        <img src={team.logo} className="w-full h-full object-contain" alt="" />
                      </div>
                      <div>
                        <p className="font-black text-slate-800 text-base leading-tight group-hover:text-indigo-600 transition-colors">
                          {team.name}
                        </p>
                        <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase">
                          Team ID: {team.id}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-2 text-slate-600 font-bold text-sm">
                      <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                        <User size={16} />
                      </div>
                      {team.founderName}
                    </div>
                  </td>
                  <td className="px-8 py-6 text-center">
                    <span className="bg-slate-50 text-slate-500 px-3 py-1.5 rounded-xl text-sm font-black tabular-nums border border-slate-100">
                      {team.memberCount}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-1.5 text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-xl border border-indigo-100 w-fit text-sm font-black tabular-nums">
                      <Footprints size={14} />
                      {team.totalSteps.toLocaleString()}
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-1.5 text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-100 w-fit text-sm font-black tabular-nums">
                      <Ruler size={14} />
                      {team.totalDistance.toLocaleString()}
                    </div>
                  </td>
                  <td className="px-8 py-6 text-slate-500 font-bold text-sm">
                    <div className="flex items-center gap-2">
                      <Calendar size={14} className="text-slate-300" />
                      {team.createdAt}
                    </div>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <button className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all">
                      <ExternalLink size={18} />
                    </button>
                  </td>
                </tr>
              ))}
              {displayTeams.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-8 py-20 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-200">
                        <Flag size={32} />
                      </div>
                      <p className="text-slate-400 font-bold italic">该活动尚未有任何战队加入</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
