
import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, useParams } from 'react-router-dom';
import { ArrowLeft, Save, Medal, Award, Image as ImageIcon, Crosshair } from 'lucide-react';
import { useBadge, useActivities, useCheckpoints, useRoutes } from '../../hooks/useMockData';
import { BadgeTriggerType, BadgeCategory } from '../../types';

export const BadgeCreate: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const isEdit = !!id;
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  
  // Hooks for data
  const { data: badgeData, isLoading: isBadgeLoading } = useBadge(id || '');
  const { data: activities } = useActivities();
  const { data: allCheckpoints } = useCheckpoints(); // fetch all then filter
  const { data: allRoutes } = useRoutes(); // fetch all then filter

  const initialActivityId = queryParams.get('activityId') || activities[activities.length - 1]?.id || '';

  const [formData, setFormData] = useState({
    name: '',
    code: '',
    activityId: initialActivityId,
    icon: '',
    category: 'ACHIEVEMENT' as BadgeCategory,
    triggerType: 'CHECKPOINT' as BadgeTriggerType,
    triggerValue: '',
    triggerDesc: ''
  });

  useEffect(() => {
    if (isEdit && badgeData) {
      setFormData({
        name: badgeData.name,
        code: badgeData.code,
        activityId: badgeData.activityId,
        icon: badgeData.icon,
        category: badgeData.category,
        triggerType: badgeData.triggerType,
        triggerValue: badgeData.triggerValue,
        triggerDesc: badgeData.triggerDesc
      });
    } else if (!isEdit && activities.length > 0 && !formData.activityId) {
       setFormData(prev => ({ ...prev, activityId: activities[activities.length - 1].id }));
    }
  }, [badgeData, isEdit, activities]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const relevantCheckpoints = allCheckpoints.filter(cp => cp.goActivityId === formData.activityId);
  const relevantRoutes = allRoutes.filter(r => r.goActivityId === formData.activityId);

  if (isEdit && isBadgeLoading) return <div className="p-20 text-center text-slate-400">Loading...</div>;

  return (
    <div className="w-full space-y-6">
      <div className="flex items-center gap-4">
        <button 
          onClick={() => navigate(-1)}
          className="w-12 h-12 rounded-2xl border border-slate-200 flex items-center justify-center text-slate-400 hover:text-slate-800 bg-white shadow-sm transition-all"
        >
          <ArrowLeft size={24} />
        </button>
        <div>
          <h3 className="text-3xl font-black text-slate-800 tracking-tight">{isEdit ? '编辑徽章' : '创建新徽章'}</h3>
          <p className="text-slate-400 text-sm font-medium">配置徽章的视觉、标识及全自动触发逻辑</p>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] p-10 border border-slate-100 shadow-xl shadow-slate-200/20 relative overflow-hidden">
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-indigo-50 rounded-full blur-3xl opacity-50"></div>
        
        <form className="space-y-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-7 space-y-10">
              {/* 基础信息 */}
              <section className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-indigo-100 flex items-center justify-center text-indigo-600">
                    <Medal size={18} />
                  </div>
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">徽章定义 (Identity)</h4>
                </div>
                
                <div className="grid grid-cols-2 gap-6">
                  <div className="col-span-2 sm:col-span-1">
                    <label className="block text-sm font-black text-slate-700 mb-2">所属活动</label>
                    <select 
                      name="activityId"
                      value={formData.activityId}
                      onChange={handleInputChange}
                      className="w-full px-5 py-4 bg-slate-50 border-2 border-transparent focus:border-indigo-500 focus:bg-white rounded-2xl outline-none transition-all text-slate-800 font-bold"
                    >
                      {activities.map(act => (
                        <option key={act.id} value={act.id}>{act.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <label className="block text-sm font-black text-slate-700 mb-2">唯一标识 (Code)</label>
                    <input 
                      type="text" 
                      name="code"
                      value={formData.code}
                      onChange={handleInputChange}
                      placeholder="如: BDG_HERO_2024"
                      className="w-full px-5 py-4 bg-slate-50 border-2 border-transparent focus:border-indigo-500 focus:bg-white rounded-2xl outline-none transition-all text-slate-800 font-black uppercase"
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-sm font-black text-slate-700 mb-2">徽章名称 (Name)</label>
                    <input 
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="徽章展示名称"
                      className="w-full px-6 py-5 bg-slate-50 border-2 border-transparent focus:border-indigo-500 focus:bg-white rounded-2xl outline-none transition-all text-slate-800 font-black text-xl"
                    />
                  </div>
                </div>
              </section>

              {/* 触发逻辑 */}
              <section className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-rose-100 flex items-center justify-center text-rose-600">
                    <Crosshair size={18} />
                  </div>
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">触发规则 (Trigger)</h4>
                </div>

                <div className="space-y-6 p-8 bg-slate-50 rounded-[2rem] border border-slate-100">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-black text-slate-700 mb-2">触发类型</label>
                      <select 
                        name="triggerType"
                        value={formData.triggerType}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-white border-2 border-transparent focus:border-rose-500 rounded-xl outline-none transition-all font-bold"
                      >
                        <option value="CHECKPOINT">到达指定打卡点</option>
                        <option value="ROUTE_COMPLETION">完成整条路线</option>
                        <option value="SOCIAL">社交分享达标</option>
                        <option value="STEP_COUNT">累计步数达标</option>
                        <option value="CUSTOM">其他自定义逻辑</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-black text-slate-700 mb-2">触发参数</label>
                      {formData.triggerType === 'CHECKPOINT' ? (
                        <select name="triggerValue" value={formData.triggerValue} onChange={handleInputChange} className="w-full px-4 py-3 bg-white border-2 border-transparent focus:border-rose-500 rounded-xl outline-none transition-all font-bold">
                          <option value="">选择站点...</option>
                          {relevantCheckpoints.map(cp => <option key={cp.id} value={cp.id}>{cp.name}</option>)}
                        </select>
                      ) : formData.triggerType === 'ROUTE_COMPLETION' ? (
                        <select name="triggerValue" value={formData.triggerValue} onChange={handleInputChange} className="w-full px-4 py-3 bg-white border-2 border-transparent focus:border-rose-500 rounded-xl outline-none transition-all font-bold">
                          <option value="">选择路线...</option>
                          {relevantRoutes.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
                        </select>
                      ) : (
                        <input type="text" name="triggerValue" value={formData.triggerValue} onChange={handleInputChange} placeholder="输入数值或条件标识" className="w-full px-4 py-3 bg-white border-2 border-transparent focus:border-rose-500 rounded-xl outline-none transition-all font-bold" />
                      )}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-black text-slate-700 mb-2">条件文案描述</label>
                    <textarea 
                      name="triggerDesc"
                      value={formData.triggerDesc}
                      onChange={handleInputChange}
                      rows={2}
                      placeholder="用户在徽章详情页看到的解锁条件说明..."
                      className="w-full px-4 py-3 bg-white border-2 border-transparent focus:border-rose-500 rounded-xl outline-none transition-all font-medium resize-none"
                    ></textarea>
                  </div>
                </div>
              </section>
            </div>

            <div className="lg:col-span-5 space-y-10">
              {/* 视觉配置 */}
              <section className="bg-slate-50 rounded-[2.5rem] p-10 border border-slate-100 space-y-8">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-amber-100 flex items-center justify-center text-amber-600">
                    <ImageIcon size={18} />
                  </div>
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">视觉表现 (Visual)</h4>
                </div>

                <div className="flex flex-col items-center gap-6">
                  <div className="w-40 h-40 rounded-3xl bg-white border-4 border-white shadow-2xl flex items-center justify-center overflow-hidden relative group">
                    {formData.icon ? (
                      <img src={formData.icon} className="w-full h-full object-contain p-4" alt="Preview" />
                    ) : (
                      <div className="text-slate-200 flex flex-col items-center gap-2 italic">
                        <Award size={64} />
                        <span className="text-[10px] font-black">BADGE PREVIEW</span>
                      </div>
                    )}
                  </div>
                  <div className="w-full space-y-4">
                    <label className="block text-sm font-black text-slate-700 text-center">徽章图标 URL</label>
                    <input 
                      type="text" 
                      name="icon"
                      value={formData.icon}
                      onChange={handleInputChange}
                      placeholder="https://..."
                      className="w-full px-4 py-3 bg-white border-2 border-transparent focus:border-amber-500 rounded-xl outline-none transition-all text-xs font-bold"
                    />
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-200 space-y-4">
                  <label className="block text-sm font-black text-slate-700">徽章分类</label>
                  <div className="grid grid-cols-2 gap-3">
                    {['ACHIEVEMENT', 'EVENT', 'SOCIAL', 'HONOR'].map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setFormData({...formData, category: cat as BadgeCategory})}
                        className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all ${
                          formData.category === cat 
                            ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-100' 
                            : 'bg-white text-slate-400 border-slate-100 hover:border-indigo-200'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>
              </section>
            </div>
          </div>

          <div className="pt-10 border-t border-slate-100 flex items-center justify-end gap-6">
            <button 
              type="button"
              onClick={() => navigate(-1)}
              className="px-10 py-5 rounded-2xl text-slate-400 font-black hover:text-slate-800 transition-all uppercase tracking-widest text-sm"
            >
              取消
            </button>
            <button 
              type="submit"
              className="px-16 py-5 rounded-3xl bg-indigo-600 text-white font-black text-xl hover:bg-indigo-700 hover:scale-[1.03] active:scale-[0.97] transition-all shadow-xl shadow-indigo-100 flex items-center gap-3"
            >
              <Save size={24} />
              {isEdit ? '保存徽章配置' : '发布徽章'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
