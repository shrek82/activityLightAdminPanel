
import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, Save, Gift, Info, Activity as ActivityIcon, Sparkles } from 'lucide-react';
import { useActivities } from '../../hooks/useMockData';

export const TreasureTaskCreate: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  
  const { data: activities, isLoading } = useActivities();
  const initialActivityId = queryParams.get('activityId') || activities[activities.length - 1]?.id || '';

  const [formData, setFormData] = useState({
    name: '',
    activityId: initialActivityId,
    isActive: true
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'isActive' ? value === 'true' : value
    }));
  };

  const currentActivity = activities.find(a => a.id === formData.activityId);

  if (isLoading) return <div className="p-20 text-center text-slate-400">Loading...</div>;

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
          <h3 className="text-3xl font-black text-slate-800 tracking-tight">初始化抽奖任务</h3>
          <p className="text-slate-400 text-sm font-medium">为特定的步行活动配置奖励模型与中奖逻辑</p>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] p-10 border border-slate-100 shadow-xl shadow-slate-200/20 relative overflow-hidden">
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-amber-50 rounded-full blur-3xl opacity-50"></div>
        
        <form className="space-y-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            {/* 左侧主要信息 */}
            <div className="lg:col-span-7 space-y-10">
              <section className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-amber-100 flex items-center justify-center text-amber-600">
                    <Gift size={18} />
                  </div>
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">基础配置 (Basic Config)</h4>
                </div>
                
                <div className="space-y-8">
                  <div className="group">
                    <label className="block text-sm font-black text-slate-700 mb-3 ml-1">所属活动 (Target Activity)</label>
                    <div className="relative">
                      <ActivityIcon className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
                      <select 
                        name="activityId"
                        value={formData.activityId}
                        onChange={handleInputChange}
                        className="w-full pl-14 pr-6 py-4 bg-slate-50 border-2 border-transparent focus:border-amber-500 focus:bg-white rounded-2xl outline-none transition-all text-slate-800 font-bold appearance-none"
                      >
                        {activities.map(act => (
                          <option key={act.id} value={act.id}>{act.name}</option>
                        ))}
                      </select>
                    </div>
                    {currentActivity && (
                       <p className="text-[10px] font-bold text-slate-400 mt-2 ml-1">
                         * 活动周期: {currentActivity.startTime} ~ {currentActivity.endTime}
                       </p>
                    )}
                  </div>

                  <div className="group">
                    <label className="block text-sm font-black text-slate-700 mb-3 ml-1">任务显示名称 (Task Name)</label>
                    <input 
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="例如：环湖悦跑-限时惊喜盲盒"
                      className="w-full px-6 py-5 bg-slate-50 border-2 border-transparent focus:border-amber-500 focus:bg-white rounded-2xl outline-none transition-all text-slate-800 font-black text-lg shadow-inner-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-black text-slate-700 mb-3 ml-1">运行状态 (Status)</label>
                    <select 
                      name="isActive"
                      value={formData.isActive.toString()}
                      onChange={handleInputChange}
                      className="w-full px-6 py-4 bg-slate-50 border-2 border-transparent focus:border-amber-500 focus:bg-white rounded-2xl outline-none transition-all text-slate-800 font-bold"
                    >
                      <option value="true">激活 (Active) - 立即上线</option>
                      <option value="false">禁用 (Disabled) - 仅作为草稿保存</option>
                    </select>
                  </div>
                </div>
              </section>
            </div>

            {/* 右侧逻辑说明 */}
            <div className="lg:col-span-5">
              <div className="bg-slate-50 rounded-[2rem] p-8 border border-slate-100 space-y-6">
                 <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-violet-100 flex items-center justify-center text-violet-600">
                      <Sparkles size={18} />
                    </div>
                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">初始化逻辑说明</h4>
                 </div>

                 <div className="space-y-6">
                    <div className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm">
                       <p className="text-xs font-black text-slate-800 mb-2">① 步数扣除逻辑</p>
                       <p className="text-[11px] text-slate-500 leading-relaxed font-bold">
                         抽奖任务初始化后，用户在小程序端点击“立即开启”将根据活动设定的单次抽奖步数消耗其已累积步数。
                       </p>
                    </div>

                    <div className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm">
                       <p className="text-xs font-black text-slate-800 mb-2">② 奖池依赖</p>
                       <p className="text-[11px] text-slate-500 leading-relaxed font-bold">
                         任务创建完成后，您需要进入“详情配置”页面，手动添加奖品名称、图片、库存及中奖概率。
                       </p>
                    </div>

                    <div className="p-5 bg-amber-50 rounded-2xl border border-amber-100 flex gap-3">
                       <Info size={16} className="text-amber-500 shrink-0" />
                       <p className="text-[10px] text-amber-700 font-bold leading-relaxed">
                         提示：若该活动已存在绑定的抽奖任务，重复创建将覆盖旧的任务模型。
                       </p>
                    </div>
                 </div>
              </div>
            </div>
          </div>

          <div className="pt-10 border-t border-slate-100 flex items-center justify-end gap-6">
            <button 
              type="button"
              onClick={() => navigate(-1)}
              className="px-10 py-4 rounded-2xl text-slate-400 font-black hover:text-slate-800 transition-all uppercase tracking-widest text-sm"
            >
              取消
            </button>
            <button 
              type="submit"
              className="px-16 py-4 rounded-2xl bg-amber-500 text-white font-black text-xl hover:bg-amber-600 hover:shadow-2xl hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-amber-100 flex items-center gap-3"
            >
              <Save size={24} />
              保存并去配置奖项
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
