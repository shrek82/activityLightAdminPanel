
import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Edit, Calendar, Users, Map, Clock, ChevronRight, Target, Zap, ExternalLink } from 'lucide-react';
import { useActivity, useRoutes } from '../../hooks/useMockData';
import { ActivityStatus } from '../../types';

export const ActivityView: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const { data: activity, isLoading: isActivityLoading } = useActivity(id || '');
  const { data: routes, isLoading: isRoutesLoading } = useRoutes(id);

  if (isActivityLoading || isRoutesLoading) {
    return <div className="p-20 text-center text-slate-400 font-bold">加载中...</div>;
  }

  if (!activity) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-slate-800">未找到活动</h2>
        <button onClick={() => navigate('/activity')} className="mt-4 text-indigo-600 font-medium">返回列表</button>
      </div>
    );
  }

  const relatedRoutes = routes; // Hook already filters by activityId

  const getStatusLabel = (status: ActivityStatus) => {
    switch (status) {
      case ActivityStatus.ONGOING: return '进行中';
      case ActivityStatus.FINISHED: return '已结束';
      case ActivityStatus.NOT_STARTED: return '未开始';
      default: return '未知';
    }
  };

  return (
    <div className="space-y-8 w-full">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/activity')}
            className="w-12 h-12 rounded-2xl border border-slate-200 flex items-center justify-center text-slate-400 hover:text-slate-800 bg-white transition-all shadow-sm"
          >
            <ArrowLeft size={24} />
          </button>
          <div>
            <h3 className="text-3xl font-black text-slate-800 tracking-tight">{activity.name}</h3>
            <div className="flex items-center gap-3 mt-1">
              <span className={`px-3 py-1 rounded-xl text-[10px] font-black uppercase tracking-wider ${
                activity.status === ActivityStatus.ONGOING ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
              }`}>
                {getStatusLabel(activity.status)}
              </span>
              <span className="text-slate-300 text-[10px] font-bold uppercase tracking-widest flex items-center gap-1">
                <Clock size={12} /> Model ID: {activity.id}
              </span>
            </div>
          </div>
        </div>
        <div className="flex gap-4">
          <Link 
            to={`/participant?activityId=${activity.id}`}
            className="bg-white border-2 border-indigo-600 text-indigo-600 px-6 py-3 rounded-2xl flex items-center gap-2 hover:bg-indigo-50 transition-all font-black text-lg"
          >
            <Users size={20} />
            查看参加者
          </Link>
          <button className="bg-indigo-600 text-white px-8 py-3 rounded-2xl flex items-center gap-2 hover:bg-indigo-700 hover:scale-[1.02] transition-all shadow-xl shadow-indigo-100 font-black text-lg">
            <Edit size={20} />
            修改配置
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-12 space-y-8">
          {/* Main Info */}
          <div className="bg-white rounded-[2.5rem] p-10 border border-slate-100 shadow-sm">
            <h4 className="text-xl font-black text-slate-800 mb-8 flex items-center gap-3">
              <span className="w-2 h-8 bg-indigo-600 rounded-full"></span>
              核心模型参数
            </h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              <div className="p-8 bg-indigo-50/50 rounded-[2rem] border border-indigo-100/50">
                <div className="flex items-center gap-2 text-indigo-400 mb-3 uppercase tracking-widest font-black text-[10px]">
                  <Target size={14} /> 目标步数 (StepTarget)
                </div>
                <p className="text-4xl font-black text-indigo-600 leading-none">{activity.stepTarget.toLocaleString()}</p>
              </div>
              <div className="p-8 bg-amber-50/50 rounded-[2rem] border border-amber-100/50">
                <div className="flex items-center gap-2 text-amber-400 mb-3 uppercase tracking-widest font-black text-[10px]">
                  <Zap size={14} /> 换算系数 (StepsPerKm)
                </div>
                <p className="text-4xl font-black text-amber-600 leading-none">{activity.stepsPerKm}</p>
              </div>
            </div>

            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex gap-4 p-6 bg-slate-50/50 rounded-3xl border border-slate-100/50">
                  <Calendar className="text-indigo-400 mt-1" size={20} />
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase mb-1 tracking-widest">开始日期</p>
                    <p className="text-slate-700 font-black">{activity.startTime}</p>
                  </div>
                </div>
                <div className="flex gap-4 p-6 bg-slate-50/50 rounded-3xl border border-slate-100/50">
                  <Calendar className="text-rose-400 mt-1" size={20} />
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase mb-1 tracking-widest">结束日期</p>
                    <p className="text-slate-700 font-black">{activity.endTime}</p>
                  </div>
                </div>
              </div>
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase mb-4 tracking-widest ml-1">规则详情 (RuleDesc)</p>
                <div className="text-slate-600 leading-relaxed bg-white border border-slate-100 p-8 rounded-[2rem] shadow-inner-sm font-medium">
                  {activity.ruleDesc}
                </div>
              </div>
            </div>
          </div>

          {/* Related Routes */}
          <div className="space-y-6">
            <div className="flex items-center justify-between px-4">
              <h4 className="text-2xl font-black text-slate-800 flex items-center gap-3">
                <span className="w-2 h-8 bg-violet-600 rounded-full"></span>
                关联路线列表 ({relatedRoutes.length})
              </h4>
              <Link to="/route/create" className="text-sm font-black text-indigo-600 hover:text-indigo-700 bg-white border border-indigo-100 px-6 py-3 rounded-2xl transition-all shadow-sm">新增路线</Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedRoutes.map(route => (
                <Link 
                  key={route.id} 
                  to={`/route/view/${route.id}`}
                  className="bg-white p-8 rounded-[2.5rem] border border-slate-100 hover:border-indigo-200 hover:shadow-2xl hover:-translate-y-1 transition-all group flex items-center justify-between"
                >
                  <div className="flex items-center gap-5">
                    <div className="w-16 h-16 rounded-[1.5rem] bg-violet-50 text-violet-600 flex items-center justify-center group-hover:bg-violet-600 group-hover:text-white transition-all shadow-sm">
                      <Map size={32} />
                    </div>
                    <div>
                      <h5 className="font-black text-slate-800 text-xl group-hover:text-indigo-600 transition-colors">{route.name}</h5>
                      <p className="text-sm font-bold text-slate-400 mt-1">
                        {route.totalDistance.toLocaleString()} M · 
                        系数: {route.stepPerKm}
                      </p>
                    </div>
                  </div>
                  <ChevronRight size={28} className="text-slate-200 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
