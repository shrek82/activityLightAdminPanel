
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Plus, Search, Map as MapIcon, Ruler, User, Users2, Eye, Edit, Trash2 } from 'lucide-react';
import { useActivityContext } from '../../contexts/ActivityContext';
import { useActivity, useRoutes } from '../../hooks/useMockData';
import { PageHeader } from '../../components/common/PageHeader';
import { ActivitySelector } from '../../components/common/ActivitySelector';

export const RouteList: React.FC = () => {
  const { currentActivityId, setActivityId } = useActivityContext();
  const { data: currentActivity } = useActivity(currentActivityId);
  const { data: routes } = useRoutes(currentActivityId);
  const [searchTerm, setSearchTerm] = useState('');
  
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const urlActivityId = queryParams.get('activityId');

  // Sync URL param to Context if present and different
  useEffect(() => {
    if (urlActivityId && urlActivityId !== currentActivityId) {
      setActivityId(urlActivityId);
    }
  }, [urlActivityId, currentActivityId, setActivityId]);

  const filteredRoutes = routes.filter(r => {
    return r.name.toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <div className="space-y-6">
      <PageHeader
        badgeLabel="Route Management"
        badgeColor="violet"
        title={
          <>
            {currentActivity?.name || '未选择活动'}
            <span className="text-slate-300 text-sm font-bold">的路线</span>
          </>
        }
        subtitle={
          <>
            共配置了 <span className="text-violet-600">{filteredRoutes.length}</span> 条步行路线
          </>
        }
        action={
          <>
            <ActivitySelector themeColor="violet" />
            <Link 
              to="/route/create" 
              className="bg-violet-600 text-white px-6 py-4 rounded-2xl flex items-center gap-2 hover:bg-violet-700 hover:scale-[1.02] transition-all shadow-xl shadow-violet-100 font-black text-sm"
            >
              <Plus size={20} /> 新建路线
            </Link>
          </>
        }
      />

      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-50 flex items-center gap-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
            <input 
              type="text" 
              placeholder="搜索路线名称..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-50 border-none rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/10 transition-all font-bold text-slate-700"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                <th className="px-8 py-5">路线主体</th>
                <th className="px-8 py-5">总里程 (M)</th>
                <th className="px-8 py-5 text-center">完成人数</th>
                <th className="px-8 py-5 text-center">完成战队数</th>
                <th className="px-8 py-5 text-right">管理操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredRoutes.map((route) => (
                <tr key={route.id} className="hover:bg-slate-50/60 transition-colors group">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-violet-50 text-violet-600 flex items-center justify-center shrink-0 group-hover:bg-violet-600 group-hover:text-white transition-all shadow-sm">
                        <MapIcon size={24} />
                      </div>
                      <div>
                        <p className="font-black text-slate-800 text-base leading-tight group-hover:text-violet-600 transition-colors">
                          {route.name}
                        </p>
                        <p className="text-[10px] font-bold text-slate-400 uppercase mt-1">
                          ID: {route.id}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-sm font-black tabular-nums text-slate-700">
                    <div className="flex items-center gap-2">
                      <Ruler size={14} className="text-slate-300" />
                      {route.totalDistance.toLocaleString()}
                    </div>
                  </td>
                  <td className="px-8 py-6 text-center">
                    <div className="inline-flex items-center gap-1.5 bg-indigo-50 text-indigo-600 px-3 py-1.5 rounded-xl border border-indigo-100 text-sm font-black tabular-nums">
                      <User size={14} />
                      {(route.finishedParticipants || 0).toLocaleString()}
                    </div>
                  </td>
                  <td className="px-8 py-6 text-center">
                    <div className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-600 px-3 py-1.5 rounded-xl border border-emerald-100 text-sm font-black tabular-nums">
                      <Users2 size={14} />
                      {(route.finishedTeams || 0).toLocaleString()}
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center justify-end gap-2">
                      <Link to={`/route/view/${route.id}`} className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-violet-600 hover:bg-violet-50 rounded-xl transition-all"><Eye size={18} /></Link>
                      <Link to={`/route/edit/${route.id}`} className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all"><Edit size={18} /></Link>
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
