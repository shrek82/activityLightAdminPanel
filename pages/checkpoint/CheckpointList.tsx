
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Plus, Search, MapPin, Navigation2, Image as ImageIcon, Eye, User, Users2, Trash2 } from 'lucide-react';
import { useActivityContext } from '../../contexts/ActivityContext';
import { useActivity, useCheckpoints, useRoutes } from '../../hooks/useMockData';
import { PageHeader } from '../../components/common/PageHeader';
import { ActivitySelector } from '../../components/common/ActivitySelector';

export const CheckpointList: React.FC = () => {
  const { currentActivityId, setActivityId } = useActivityContext();
  const { data: currentActivity } = useActivity(currentActivityId);
  const { data: checkpoints } = useCheckpoints(currentActivityId);
  const { data: availableRoutes } = useRoutes(currentActivityId);
  
  const [filterRouteId, setFilterRouteId] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const urlActivityId = queryParams.get('activityId');

  useEffect(() => {
    if (urlActivityId && urlActivityId !== currentActivityId) {
      setActivityId(urlActivityId);
    }
  }, [urlActivityId, currentActivityId, setActivityId]);

  // Reset route filter when activity changes
  useEffect(() => {
    setFilterRouteId('all');
  }, [currentActivityId]);

  const filteredCheckpoints = checkpoints.filter(cp => {
    const matchesRoute = filterRouteId === 'all' || cp.routeId === filterRouteId;
    const matchesSearch = cp.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesRoute && matchesSearch;
  });

  return (
    <div className="space-y-6">
      <PageHeader
        badgeLabel="Checkpoint Management"
        badgeColor="rose"
        title={
          <>
            {currentActivity?.name || '未选择活动'}
            <span className="text-slate-300 text-sm font-bold">的打卡点</span>
          </>
        }
        subtitle={
          <>
            当前活动下共设置了 <span className="text-rose-600">{filteredCheckpoints.length}</span> 个打卡站点
          </>
        }
        action={
          <>
            <ActivitySelector themeColor="rose" />
            <Link 
              to="/checkpoint/create" 
              className="bg-rose-600 text-white px-6 py-4 rounded-2xl flex items-center gap-2 hover:bg-rose-700 hover:scale-[1.02] transition-all shadow-xl shadow-rose-100 font-black text-sm"
            >
              <Plus size={20} /> 添加打卡点
            </Link>
          </>
        }
      />

      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-50 flex flex-wrap items-center gap-4">
          <div className="relative flex-1 min-w-[300px]">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
            <input 
              type="text" 
              placeholder="搜索打卡点名称..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-50 border-none rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-rose-500/10 transition-all font-bold text-slate-700"
            />
          </div>
          <div className="flex items-center gap-2 bg-slate-50 px-4 py-3 rounded-2xl">
            <span className="text-[10px] font-black text-slate-400 uppercase">所属路线</span>
            <select 
              value={filterRouteId}
              onChange={(e) => setFilterRouteId(e.target.value)}
              className="bg-transparent border-none text-xs font-black text-slate-700 outline-none"
            >
              <option value="all">全部路线</option>
              {availableRoutes.map(r => (
                <option key={r.id} value={r.id}>{r.name}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                <th className="px-8 py-5">站点信息</th>
                <th className="px-8 py-5">解锁步数</th>
                <th className="px-8 py-5">坐标 (X, Y)</th>
                <th className="px-4 py-5 text-center">个人完成数</th>
                <th className="px-4 py-5 text-center">战队完成数</th>
                <th className="px-8 py-5 text-right">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredCheckpoints.map((cp) => (
                <tr key={cp.id} className="hover:bg-slate-50/60 transition-colors group">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-12 rounded-xl bg-slate-100 overflow-hidden shrink-0 border border-slate-200">
                        {cp.iconPath ? <img src={cp.iconPath} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-slate-300"><ImageIcon size={16}/></div>}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                           <span className="bg-rose-500 text-white text-[9px] font-black px-1.5 py-0.5 rounded shadow-sm">#{cp.sequence}</span>
                           <p className="font-black text-slate-800 text-sm group-hover:text-rose-600 transition-colors">{cp.name}</p>
                        </div>
                        <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase truncate max-w-[200px]">Route ID: {cp.routeId}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-1.5 text-rose-600 bg-rose-50 px-3 py-1.5 rounded-xl border border-rose-100 w-fit text-sm font-black tabular-nums">
                      <Navigation2 size={12} />
                      {cp.requiredStep.toLocaleString()}
                    </div>
                  </td>
                  <td className="px-8 py-6 text-sm font-black text-slate-500 tabular-nums">
                    <div className="flex items-center gap-2">
                      <MapPin size={14} className="text-slate-300" />
                      {cp.x}, {cp.y}
                    </div>
                  </td>
                  <td className="px-4 py-6 text-center">
                    <div className="inline-flex flex-col items-center group/stat">
                      <div className="flex items-center gap-1.5 bg-amber-50 text-amber-600 px-3 py-1.5 rounded-xl border border-amber-100 text-sm font-black tabular-nums">
                        <User size={14} />
                        {(cp.individualCount || 0).toLocaleString()}
                      </div>
                      <span className="text-[9px] font-bold text-slate-300 uppercase mt-1">Individual</span>
                    </div>
                  </td>
                  <td className="px-4 py-6 text-center">
                    <div className="inline-flex flex-col items-center group/stat">
                      <div className="flex items-center gap-1.5 bg-indigo-50 text-indigo-600 px-3 py-1.5 rounded-xl border border-indigo-100 text-sm font-black tabular-nums">
                        <Users2 size={14} />
                        {(cp.teamCount || 0).toLocaleString()}
                      </div>
                      <span className="text-[9px] font-bold text-slate-300 uppercase mt-1">Team</span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center justify-end gap-2">
                      <Link to={`/checkpoint/view/${cp.id}`} className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all"><Eye size={18} /></Link>
                      <button className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all"><Trash2 size={18} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
