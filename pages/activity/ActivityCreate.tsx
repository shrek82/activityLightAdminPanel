
import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save, Info, Target, Zap, Clock, FileText, Sparkles, Calendar } from 'lucide-react';
import { ActivityStatus } from '../../types';
import { useActivity } from '../../hooks/useMockData';
import { StatusBadge } from '../../components/common/StatusBadge';

export const ActivityCreate: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const isEdit = !!id;
  
  const { data: activityData, isLoading } = useActivity(id || '');

  const [formData, setFormData] = useState({
    name: '',
    slogan: '',
    startTime: '',
    endTime: '',
    stepTarget: 50000,
    ruleDesc: '',
    stepsPerKm: 1000,
    participants: 0,
  });

  useEffect(() => {
    if (isEdit && activityData) {
      setFormData({
        name: activityData.name,
        slogan: activityData.slogan || '',
        startTime: activityData.startTime,
        endTime: activityData.endTime,
        stepTarget: activityData.stepTarget,
        ruleDesc: activityData.ruleDesc,
        stepsPerKm: activityData.stepsPerKm,
        participants: activityData.participants,
      });
    }
  }, [activityData, isEdit]);

  // Handle numerical and text input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'stepTarget' || name === 'stepsPerKm' || name === 'participants' ? parseInt(value) : value
    }));
  };

  // Automatic status calculation based on startTime and endTime
  const calculatedStatus = useMemo(() => {
    if (!formData.startTime || !formData.endTime) return ActivityStatus.NOT_STARTED;
    
    const now = new Date();
    const start = new Date(formData.startTime);
    const end = new Date(formData.endTime);

    if (now < start) return ActivityStatus.NOT_STARTED;
    if (now >= start && now <= end) return ActivityStatus.ONGOING;
    return ActivityStatus.FINISHED;
  }, [formData.startTime, formData.endTime]);

  if (isEdit && isLoading) {
    return <div className="p-20 text-center font-bold text-slate-400">正在加载活动配置...</div>;
  }

  return (
    <div className="w-full space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate(-1)}
            className="w-12 h-12 rounded-[1.2rem] border border-slate-200 flex items-center justify-center text-slate-400 hover:text-slate-800 hover:border-slate-800 bg-white shadow-sm transition-all"
          >
            <ArrowLeft size={24} />
          </button>
          <div>
            <h3 className="text-3xl font-black text-slate-800 tracking-tight">
              {isEdit ? '编辑活动配置' : '发布新挑战'}
            </h3>
            <p className="text-slate-400 text-sm font-medium">配置核心模型参数并发布活动至微信小程序</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] p-10 lg:p-14 border border-slate-100 shadow-xl shadow-slate-200/20 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-indigo-50 rounded-full blur-3xl opacity-50"></div>
        
        <form className="space-y-12 relative z-10" onSubmit={(e) => { e.preventDefault(); navigate('/activity'); }}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            {/* Left Section: Identity, Time, Slogan & Rules */}
            <div className="lg:col-span-7 space-y-12">
              
              {/* Identity Section */}
              <section className="space-y-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-xl bg-indigo-100 flex items-center justify-center text-indigo-600">
                    <FileText size={18} />
                  </div>
                  <h4 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">基础信息 (Identity)</h4>
                </div>
                
                <div className="group">
                  <label className="block text-sm font-black text-slate-700 mb-3 ml-1">活动标题 (Name)</label>
                  <input 
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="为您的挑战起一个响亮的标题..."
                    className="w-full px-6 py-5 bg-slate-50 border-2 border-transparent focus:border-indigo-500 focus:bg-white rounded-[1.5rem] outline-none transition-all text-slate-800 font-bold text-lg"
                  />
                </div>
              </section>

              {/* Time Scope Section */}
              <section className="space-y-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-xl bg-rose-100 flex items-center justify-center text-rose-600">
                    <Clock size={18} />
                  </div>
                  <h4 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">有效期 (Time Scope)</h4>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="group">
                    <label className="block text-sm font-black text-slate-700 mb-3 ml-1 flex items-center gap-2">
                       <Calendar size={14} className="text-slate-400" /> 开始时间 (StartTime)
                    </label>
                    <input 
                      type="datetime-local" 
                      name="startTime"
                      value={formData.startTime}
                      onChange={handleInputChange}
                      className="w-full px-6 py-4 bg-slate-50 border-2 border-transparent focus:border-rose-500 focus:bg-white rounded-[1.5rem] outline-none transition-all text-slate-800 font-bold"
                    />
                  </div>
                  <div className="group">
                    <label className="block text-sm font-black text-slate-700 mb-3 ml-1 flex items-center gap-2">
                       <Calendar size={14} className="text-slate-400" /> 结束时间 (EndTime)
                    </label>
                    <input 
                      type="datetime-local" 
                      name="endTime"
                      value={formData.endTime}
                      onChange={handleInputChange}
                      className="w-full px-6 py-4 bg-slate-50 border-2 border-transparent focus:border-rose-500 focus:bg-white rounded-[1.5rem] outline-none transition-all text-slate-800 font-bold"
                    />
                  </div>
                </div>
              </section>

              {/* Slogan Section */}
              <section className="space-y-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-xl bg-amber-100 flex items-center justify-center text-amber-600">
                    <Sparkles size={18} />
                  </div>
                  <h4 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">品牌呈现 (Slogan)</h4>
                </div>
                
                <div className="group">
                  <label className="block text-sm font-black text-slate-700 mb-3 ml-1">活动口号 (Slogan)</label>
                  <input 
                    type="text" 
                    name="slogan"
                    value={formData.slogan}
                    onChange={handleInputChange}
                    placeholder="一句简单的口号激发玩家的热情..."
                    className="w-full px-6 py-4 bg-slate-50 border-2 border-transparent focus:border-amber-500 focus:bg-white rounded-[1.5rem] outline-none transition-all text-slate-800 font-bold"
                  />
                </div>
              </section>

              {/* Rules Description Section */}
              <section className="space-y-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-xl bg-violet-100 flex items-center justify-center text-violet-600">
                    <Target size={18} />
                  </div>
                  <h4 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">详情内容 (Description)</h4>
                </div>

                <div className="group">
                  <label className="block text-sm font-black text-slate-700 mb-3 ml-1">规则详情 (RuleDesc)</label>
                  <textarea 
                    name="ruleDesc"
                    value={formData.ruleDesc}
                    onChange={handleInputChange}
                    rows={8}
                    placeholder="详细说明活动的参与规则、兑换方式和奖励机制..."
                    className="w-full px-6 py-5 bg-slate-50 border-2 border-transparent focus:border-violet-500 focus:bg-white rounded-[1.5rem] outline-none transition-all text-slate-800 resize-none leading-relaxed font-medium shadow-inner-sm"
                  ></textarea>
                </div>
              </section>
            </div>

            {/* Right Section: Core Model Metrics & Calculated Status */}
            <div className="lg:col-span-5 space-y-10">
              <section className="bg-slate-50 rounded-[2.5rem] p-10 border border-slate-100 space-y-10 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-violet-100 flex items-center justify-center text-violet-600">
                    <Target size={18} />
                  </div>
                  <h4 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">数值目标 (Step Metrics)</h4>
                </div>

                <div className="space-y-8">
                  {/* Status Indicator (Automatic) */}
                  <div className="p-6 bg-white rounded-3xl border border-slate-100 flex items-center justify-between">
                     <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">模型状态 (Auto-calculated)</p>
                        <StatusBadge status={calculatedStatus} />
                     </div>
                     <div className="text-right">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">当前服务器时间</p>
                        <p className="text-xs font-bold text-slate-700">{new Date().toLocaleTimeString()}</p>
                     </div>
                  </div>

                  <div className="group">
                    <label className="block text-sm font-black text-slate-700 mb-4 flex items-center justify-between">
                      总目标步数 (StepTarget)
                      <span className="text-[10px] text-slate-400 font-black">UNITS: STEPS</span>
                    </label>
                    <div className="relative">
                      <input 
                        type="number" 
                        name="stepTarget"
                        value={formData.stepTarget}
                        onChange={handleInputChange}
                        className="w-full px-8 py-6 bg-white border-2 border-violet-100 focus:border-violet-600 rounded-[1.5rem] outline-none transition-all text-4xl font-black text-violet-600 text-center"
                      />
                    </div>
                  </div>

                  <div className="group">
                    <label className="block text-sm font-black text-slate-700 mb-4 flex items-center justify-between">
                      换算系数 (StepsPerKm)
                      <span className="text-[10px] text-slate-400 font-black">1KM = ? STEPS</span>
                    </label>
                    <div className="relative">
                      <input 
                        type="number" 
                        name="stepsPerKm"
                        value={formData.stepsPerKm}
                        onChange={handleInputChange}
                        className="w-full px-8 py-5 bg-white border-2 border-amber-100 focus:border-amber-500 rounded-[1.5rem] outline-none transition-all text-3xl font-black text-amber-600 text-center"
                      />
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-white/60 backdrop-blur-sm rounded-[1.5rem] border border-slate-200/50 space-y-3">
                  <div className="flex items-center gap-2 text-indigo-600">
                    <Info size={16} />
                    <span className="text-xs font-black uppercase tracking-wider">业务逻辑说明</span>
                  </div>
                  <p className="text-[11px] text-slate-500 leading-relaxed font-medium">
                    活动状态将根据设置的有效期自动切换：<br/>
                    • 当前时间 &lt; 开始时间：<span className="text-amber-600">未开始</span><br/>
                    • 开始时间 ≤ 当前时间 ≤ 结束时间：<span className="text-emerald-600">进行中</span><br/>
                    • 当前时间 &gt; 结束时间：<span className="text-slate-500">已结束</span>
                  </p>
                </div>
              </section>
            </div>
          </div>

          <div className="pt-10 border-t border-slate-100 flex items-center justify-end gap-6">
            <button 
              type="button"
              onClick={() => navigate(-1)}
              className="px-10 py-5 rounded-2xl text-slate-400 font-black hover:text-slate-800 hover:bg-slate-50 transition-all uppercase tracking-widest text-sm"
            >
              取消
            </button>
            <button 
              type="submit"
              className="px-16 py-5 rounded-[1.5rem] bg-indigo-600 text-white font-black text-xl hover:bg-indigo-700 hover:scale-[1.03] active:scale-[0.97] transition-all shadow-2xl shadow-indigo-200 flex items-center gap-3"
            >
              <Save size={24} />
              {isEdit ? '更新活动配置' : '发布活动'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
