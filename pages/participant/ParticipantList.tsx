
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Eye, Footprints, X, Users2 } from 'lucide-react';
import { useActivityContext } from '../../contexts/ActivityContext';
import { useActivity, useParticipants } from '../../hooks/useMockData';
import { PageHeader } from '../../components/common/PageHeader';
import { ActivitySelector } from '../../components/common/ActivitySelector';

export const ParticipantList: React.FC = () => {
  const { currentActivityId, setActivityId } = useActivityContext();
  const { data: currentActivity } = useActivity(currentActivityId);
  const { data: participants } = useParticipants(currentActivityId);
  const [searchTerm, setSearchTerm] = useState('');

  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const urlActivityId = queryParams.get('activityId');

  useEffect(() => {
    if (urlActivityId && urlActivityId !== currentActivityId) {
      setActivityId(urlActivityId);
    }
  }, [urlActivityId, currentActivityId, setActivityId]);

  const filteredParticipants = participants.filter(p => {
    const matchesSearch = p.nickname.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  const clearSearch = () => {
    setSearchTerm('');
  };

  return (
    <div className="space-y-6">
      <PageHeader
        badgeLabel="Activity Scope"
        badgeColor="indigo"
        title={
          <>
            {currentActivity?.name || '未选择活动'}
            <span className="text-slate-300 text-sm font-bold">的参与用户</span>
          </>
        }
        subtitle={
          <>
            当前共有 <span className="text-indigo-600">{filteredParticipants.length}</span> 位参与者正在挑战中
          </>
        }
        action={<ActivitySelector themeColor="indigo" />}
      />

      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-50 flex items-center gap-4">
          <div className="relative flex-1 w-full lg:max-w-sm">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
            <input 
              type="text" 
              placeholder="搜索用户昵称或姓名..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-50 border-none rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/10 transition-colors font-bold text-slate-700"
            />
          </div>
          
          {searchTerm && (
            <button onClick={clearSearch} className="p-3 text-slate-400 hover:text-rose-500 rounded-2xl transition-colors bg-slate-50 flex items-center gap-2 text-xs font-black uppercase tracking-widest">
              <X size={16} /> 清除搜索
            </button>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                <th className="px-8 py-5">用户主体</th>
                <th className="px-4 py-5 text-center">总打卡</th>
                <th className="px-4 py-5 text-center">个人模式</th>
                <th className="px-4 py-5 text-center">团队模式</th>
                <th className="px-4 py-5 text-center">打卡天数</th>
                <th className="px-4 py-5 text-center">Buff</th>
                <th className="px-8 py-5">最终排名步数(BUFF)</th>
                <th className="px-8 py-5 text-right">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredParticipants.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50/60 transition-colors group">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <img src={p.avatar} className="w-11 h-11 rounded-2xl shadow-sm border border-white" alt="" />
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full"></div>
                      </div>
                      <div>
                        <p className="font-black text-slate-800 text-sm leading-tight group-hover:text-indigo-600 transition-colors">{p.nickname}</p>
                        <p className="text-[10px] font-bold text-slate-400 uppercase mt-0.5">UID: {p.userId}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-6 text-center">
                    <Link to={`/participant/history/${p.userId}`} className="flex flex-col items-center group/link">
                      <span className="text-sm font-black text-slate-800 group-hover/link:text-indigo-600 underline decoration-indigo-200 underline-offset-4">
                        {p.checkInCount} 次
                      </span>
                      <span className="text-[10px] text-slate-400 font-bold tabular-nums">
                        {p.checkInSteps.toLocaleString()} 步
                      </span>
                    </Link>
                  </td>
                  <td className="px-4 py-6 text-center">
                    <Link to={`/participant/history/${p.userId}?type=individual`} className="flex flex-col items-center group/link">
                      <span className="text-sm font-black text-amber-600 hover:text-amber-700 bg-amber-50 px-2.5 py-1 rounded-lg transition-colors">
                        {p.individualCheckInCount} 次
                      </span>
                      <span className="text-[10px] text-amber-500/60 font-bold tabular-nums mt-1">
                        {p.individualCheckInSteps.toLocaleString()} 步
                      </span>
                    </Link>
                  </td>
                  <td className="px-4 py-6 text-center">
                    <Link to={`/participant/history/${p.userId}?type=team`} className="flex flex-col items-center group/link">
                      <span className="text-sm font-black text-indigo-600 hover:text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-lg transition-colors">
                        {p.teamCheckInCount} 次
                      </span>
                      <span className="text-[10px] text-indigo-500/60 font-bold tabular-nums mt-1">
                        {p.teamCheckInSteps.toLocaleString()} 步
                      </span>
                    </Link>
                  </td>
                  <td className="px-4 py-6 text-center">
                    <Link to={`/participant/history/${p.userId}?activeDays=true`} className="flex flex-col items-center group/link">
                      <span className="text-sm font-black text-emerald-600 hover:text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg transition-colors">
                        {p.activeDays}
                      </span>
                      <span className="text-[10px] text-emerald-500/60 font-bold mt-1 tabular-nums">
                        日均 {p.activeDays > 0 ? Math.round(p.totalSteps / p.activeDays).toLocaleString() : 0} 步
                      </span>
                    </Link>
                  </td>
                  <td className="px-4 py-6 text-center">
                    <div className="flex flex-col items-center gap-1.5">
                        <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-lg tabular-nums">
                            +{p.buffCount || 0}
                        </span>
                        <span className="text-[10px] font-black text-rose-500 bg-rose-50 px-2 py-0.5 rounded-lg tabular-nums">
                            -{p.debuffCount || 0}
                        </span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-1.5 text-slate-600 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100 w-fit">
                      <Footprints size={14} className="text-indigo-400" />
                      <span className="text-sm font-black tabular-nums">{p.totalSteps.toLocaleString()}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <Link 
                      to={`/participant/view/${p.id}`} 
                      className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all"
                    >
                      <Eye size={18} />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredParticipants.length === 0 && (
          <div className="p-20 text-center">
            <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-4 text-slate-200">
              <Users2 size={32} />
            </div>
            <p className="text-slate-400 font-bold">该活动下暂无匹配的参与用户</p>
          </div>
        )}
      </div>
    </div>
  );
};
