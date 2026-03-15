
import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Edit, MapPin, Plus, Flag, Trash2, ChevronRight, Ruler, Zap } from 'lucide-react';
import { useRoute, useCheckpoints, useActivity } from '../../hooks/useMockData';

export const RouteView: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const { data: route, isLoading: isRouteLoading } = useRoute(id || '');
  // Since we don't have a direct "getCheckpointsByRouteId" in the hook, we get all and filter (or rely on existing patterns).
  // The useCheckpoints hook accepts activityId. It does NOT accept routeId currently.
  // However, for this specific view, we likely want to fetch checkpoints associated with the route's activity, then filter.
  // Or better, update useCheckpoints logic. For now, we follow the existing pattern of getting checkpoints by activity, but wait...
  // The route has a goActivityId.
  
  const activityId = route?.goActivityId;
  const { data: activity } = useActivity(activityId || '');
  const { data: allCheckpoints } = useCheckpoints(activityId);

  if (isRouteLoading) return <div className="p-20 text-center text-slate-400 font-bold">加载中...</div>;
  if (!route) return <div className="p-20 text-center font-bold">路线未找到</div>;

  // Filter checkpoints for this specific route
  const checkpoints = allCheckpoints.filter(cp => cp.routeId === id).sort((a, b) => a.sequence - b.sequence);

  return (
    <div className="w-full space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/route')}
            className="w-12 h-12 rounded-2xl border border-slate-200 flex items-center justify-center text-slate-400 hover:text-slate-800 bg-white hover:border-slate-800 transition-all shadow-sm"
          >
            <ArrowLeft size={24} />
          </button>
          <div>
            <div className="flex items-center gap-3">
              <h3 className="text-3xl font-black text-slate-800 tracking-tight">{route.name}</h3>
              <span className="bg-slate-100 text-slate-500 text-[10px] px-2.5 py-1 rounded-lg font-black uppercase tracking-widest">ID: {route.id}</span>
            </div>
            <p className="text-slate-400 text-sm mt-1 flex items-center gap-2">
              关联活动 (GoActivityID): <Link to={`/activity/view/${activity?.id}`} className="text-violet-600 hover:underline font-bold inline-flex items-center gap-1">{activity?.name || route.goActivityId} <ChevronRight size={12} /></Link>
            </p>
          </div>
        </div>
        <div className="flex gap-4">
          <button className="px-6 py-3 rounded-2xl border-2 border-slate-100 text-slate-400 hover:text-rose-600 hover:border-rose-100 hover:bg-rose-50 transition-all font-bold flex items-center gap-2">
            <Trash2 size={18} />
            下线
          </button>
          <Link 
            to={`/route/edit/${route.id}`}
            className="bg-violet-600 text-white px-8 py-3 rounded-2xl flex items-center gap-2 hover:bg-violet-700 hover:scale-[1.02] transition-all shadow-xl shadow-violet-200 font-black text-lg"
          >
            <Edit size={20} />
            编辑路线
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* 模型概览 */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm space-y-8">
            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2">
              <span className="w-1 h-3 bg-violet-600 rounded-full"></span> 路线模型概览
            </h4>
            
            <div className="grid grid-cols-1 gap-4">
              <div className="p-6 bg-violet-50 rounded-3xl border border-violet-100/50">
                <div className="flex items-center gap-1.5 text-[10px] font-black text-violet-400 uppercase mb-2 tracking-wider">
                  <Ruler size={14} /> 路线总里程
                </div>
                <p className="text-4xl font-black text-violet-600 leading-none">{route.totalDistance} <span className="text-sm font-normal">米</span></p>
              </div>
              
              <div className="p-6 bg-amber-50 rounded-3xl border border-amber-100/50">
                <div className="flex items-center gap-1.5 text-[10px] font-black text-amber-500 uppercase mb-2 tracking-wider">
                  <Zap size={14} /> 里程兑换系数
                </div>
                <p className="text-4xl font-black text-amber-600 leading-none">{route.stepPerKm}</p>
                <p className="mt-3 text-[10px] font-bold text-amber-400">StepPerKm 系数 (默认50)</p>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-50">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider mb-3">路线简介</p>
              <p className="text-sm text-slate-500 leading-relaxed italic bg-slate-50 p-4 rounded-2xl">
                "{route.description}"
              </p>
            </div>
          </div>
        </div>

        {/* 打卡站点预览 */}
        <div className="lg:col-span-8 space-y-8">
          <div className="bg-white rounded-[2.5rem] p-10 border border-slate-100 shadow-sm">
            <div className="flex items-center justify-between mb-10">
              <h4 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-3">
                <span className="w-2 h-8 bg-rose-500 rounded-full"></span>
                打卡轨迹预览
              </h4>
              <Link to={`/checkpoint/create?routeId=${route.id}`} className="bg-rose-50 text-rose-600 px-6 py-3 rounded-2xl text-sm font-black flex items-center gap-2 hover:bg-rose-100 transition-all shadow-sm">
                <Plus size={18} />
                添加站点
              </Link>
            </div>

            <div className="relative pl-10">
              <div className="absolute left-[39px] top-6 bottom-6 w-1 bg-gradient-to-b from-rose-500 via-rose-200 to-slate-100 rounded-full"></div>

              <div className="space-y-10 relative">
                {checkpoints.length === 0 && (
                  <div className="py-12 text-center text-slate-300 font-bold italic">
                    暂无打卡站点配置
                  </div>
                )}
                {checkpoints.map((cp, idx) => (
                  <div key={cp.id} className="flex gap-8 items-center group">
                    <div className={`z-10 w-14 h-14 rounded-2xl flex items-center justify-center border-4 border-white shadow-lg transition-all group-hover:scale-110 ${
                      idx === checkpoints.length - 1 ? 'bg-rose-600 text-white' : 'bg-white text-rose-500'
                    }`}>
                      {idx === checkpoints.length - 1 ? <Flag size={24} /> : <MapPin size={24} />}
                    </div>

                    <div className="flex-1 bg-slate-50/50 rounded-3xl border border-slate-100 p-6 flex items-center justify-between group-hover:bg-white group-hover:border-rose-100 transition-all">
                      <div className="flex items-center gap-4">
                        <img src={cp.iconPath} className="w-16 h-16 rounded-2xl object-cover bg-white shadow-sm" alt="" />
                        <div>
                          <div className="flex items-center gap-2">
                             <span className="bg-rose-500 text-white text-[10px] font-black px-1.5 py-0.5 rounded-lg">序 {cp.sequence}</span>
                             <h5 className="font-bold text-slate-800">{cp.name}</h5>
                          </div>
                          <p className="text-xs text-slate-400 mt-1">解锁步数: {cp.requiredStep.toLocaleString()} 步</p>
                        </div>
                      </div>
                      <ChevronRight className="text-slate-200" size={20} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
