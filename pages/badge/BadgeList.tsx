
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Plus, Search, Award, Edit, Trash2, MapPin, CheckCircle2, Share2, RefreshCw } from 'lucide-react';
import { useActivityContext } from '../../contexts/ActivityContext';
import { useActivity, useBadges } from '../../hooks/useMockData';
import { PageHeader } from '../../components/common/PageHeader';
import { ActivitySelector } from '../../components/common/ActivitySelector';

export const BadgeList: React.FC = () => {
  const { currentActivityId, setActivityId } = useActivityContext();
  const { data: currentActivity } = useActivity(currentActivityId);
  const { data: badges } = useBadges(currentActivityId);
  const [searchTerm, setSearchTerm] = useState('');

  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const urlActivityId = queryParams.get('activityId');

  useEffect(() => {
    if (urlActivityId && urlActivityId !== currentActivityId) {
      setActivityId(urlActivityId);
    }
  }, [urlActivityId, currentActivityId, setActivityId]);
  
  const displayBadges = badges.filter(b => {
    const matchesSearch = b.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          b.code.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'ACHIEVEMENT': return { label: '成就', color: 'bg-indigo-50 text-indigo-600' };
      case 'EVENT': return { label: '活动', color: 'bg-emerald-50 text-emerald-600' };
      case 'SOCIAL': return { label: '社交', color: 'bg-rose-50 text-rose-600' };
      case 'HONOR': return { label: '荣誉', color: 'bg-amber-50 text-amber-600' };
      default: return { label: '其他', color: 'bg-slate-50 text-slate-500' };
    }
  };

  const getTriggerIcon = (type: string) => {
    switch (type) {
      case 'CHECKPOINT': return <MapPin size={12} />;
      case 'ROUTE_COMPLETION': return <CheckCircle2 size={12} />;
      case 'SOCIAL': return <Share2 size={12} />;
      default: return <Award size={12} />;
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        badgeLabel="Badge System"
        badgeColor="indigo"
        title={
          <>
            {currentActivity?.name || '未选择活动'}
            <span className="text-slate-300 text-sm font-bold">的徽章库</span>
          </>
        }
        subtitle="定义并管理用户在参与活动过程中可解锁的视觉勋章"
        action={
          <>
            <ActivitySelector themeColor="indigo" />
            
            <button 
              className="bg-white text-indigo-600 px-6 py-4 rounded-2xl flex items-center gap-2 hover:bg-indigo-50 transition-all border border-indigo-100 font-black text-sm shadow-sm group"
            >
              <RefreshCw size={20} className="group-hover:rotate-180 transition-transform duration-500" /> 同步打卡站点
            </button>

            <Link 
              to={`/badge/create?activityId=${currentActivityId}`} 
              className="bg-indigo-600 text-white px-6 py-4 rounded-2xl flex items-center gap-2 hover:bg-indigo-700 hover:scale-[1.02] transition-all shadow-xl shadow-indigo-100 font-black text-sm"
            >
              <Plus size={20} /> 创建徽章
            </Link>
          </>
        }
      />

      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-50 bg-white flex items-center gap-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
            <input 
              type="text" 
              placeholder="搜索徽章名称或标识..." 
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
                <th className="px-8 py-5">徽章信息</th>
                <th className="px-8 py-5">唯一标识 (Code)</th>
                <th className="px-8 py-5 text-center">徽章分类</th>
                <th className="px-8 py-5">触发条件</th>
                <th className="px-8 py-5 text-center">已发放数量</th>
                <th className="px-8 py-5 text-right">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {displayBadges.map((badge) => {
                const cat = getCategoryLabel(badge.category);
                return (
                  <tr key={badge.id} className="hover:bg-slate-50/60 transition-colors group">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 p-2 shrink-0 group-hover:scale-110 transition-transform shadow-sm">
                          <img src={badge.icon} className="w-full h-full object-contain" alt="" />
                        </div>
                        <div>
                          <p className="font-black text-slate-800 text-base leading-tight group-hover:text-indigo-600 transition-colors">
                            {badge.name}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <code className="text-[10px] font-black bg-slate-100 text-slate-500 px-2 py-1 rounded border border-slate-200 uppercase tracking-tighter">
                        {badge.code}
                      </code>
                    </td>
                    <td className="px-8 py-6 text-center">
                      <span className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider ${cat.color}`}>
                        {cat.label}
                      </span>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-2 text-slate-600">
                        <div className="p-1.5 bg-slate-50 rounded-lg text-slate-400 group-hover:text-indigo-500 transition-colors">
                          {getTriggerIcon(badge.triggerType)}
                        </div>
                        <span className="text-xs font-bold leading-tight max-w-[150px] line-clamp-2">
                          {badge.triggerDesc}
                        </span>
                      </div>
                    </td>
                    <td className="px-8 py-6 text-center">
                      <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-600 px-3 py-1.5 rounded-xl border border-indigo-100 text-sm font-black tabular-nums">
                        {badge.issuedCount.toLocaleString()}
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center justify-end gap-2">
                        <Link to={`/badge/edit/${badge.id}`} className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all"><Edit size={18} /></Link>
                        <button className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all"><Trash2 size={18} /></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {displayBadges.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-8 py-20 text-center text-slate-400 font-bold italic">
                    该活动暂未配置任何徽章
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
