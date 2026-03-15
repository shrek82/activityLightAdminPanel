
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save, Map as MapIcon, Info, Sliders, Ruler, Zap } from 'lucide-react';
import { useRoute, useActivities } from '../../hooks/useMockData';

export const RouteCreate: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEdit = !!id;
  
  const { data: routeData, isLoading: isRouteLoading } = useRoute(id || '');
  const { data: activities, isLoading: isActivitiesLoading } = useActivities();

  const [formData, setFormData] = useState({
    name: '',
    goActivityId: '',
    totalDistance: 1000,
    stepPerKm: 50,
    description: '',
  });

  // Populate data for Edit mode
  useEffect(() => {
    if (isEdit && routeData) {
      setFormData({
        name: routeData.name,
        goActivityId: routeData.goActivityId,
        totalDistance: routeData.totalDistance,
        stepPerKm: routeData.stepPerKm,
        description: routeData.description,
      });
    } else if (!isEdit && activities.length > 0 && !formData.goActivityId) {
      // Set default activity if creating new
      setFormData(prev => ({ ...prev, goActivityId: activities[0].id }));
    }
  }, [routeData, isEdit, activities]);

  if (isRouteLoading || isActivitiesLoading) {
    return <div className="p-20 text-center font-bold text-slate-400">Loading...</div>;
  }

  return (
    <div className="w-full space-y-6">
      <div className="flex items-center gap-4">
        <button 
          onClick={() => navigate(-1)}
          className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:text-slate-800 hover:border-slate-800 bg-white transition-all shadow-sm"
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <h3 className="text-2xl font-bold text-slate-800">{isEdit ? '编辑路线参数' : '规划新路线'}</h3>
          <p className="text-slate-400 text-sm">请根据 Go 路线模型配置核心数据</p>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] p-10 border border-slate-100 shadow-xl shadow-slate-200/20">
        <form className="space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* 核心配置 */}
            <div className="lg:col-span-7 space-y-8">
              <div>
                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                  <span className="w-1.5 h-4 bg-violet-600 rounded-full"></span> 基础信息 (Name & Activity)
                </h4>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">关联活动 (GoActivityID)</label>
                    <select 
                      value={formData.goActivityId}
                      onChange={(e) => setFormData({...formData, goActivityId: e.target.value})}
                      className="w-full px-5 py-4 bg-slate-50 border-2 border-transparent focus:border-violet-500 focus:bg-white rounded-2xl outline-none transition-all text-slate-800 font-bold"
                    >
                      {activities.map(act => (
                        <option key={act.id} value={act.id}>{act.name}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">路线名称 (Name)</label>
                    <div className="relative">
                      <MapIcon className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                      <input 
                        type="text" 
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        placeholder="请输入路线名称..."
                        className="w-full pl-14 pr-5 py-4 bg-slate-50 border-2 border-transparent focus:border-violet-500 focus:bg-white rounded-2xl outline-none transition-all text-slate-800 font-medium"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">路线描述 (Description)</label>
                    <textarea 
                      rows={6}
                      value={formData.description}
                      onChange={(e) => setFormData({...formData, description: e.target.value})}
                      placeholder="详细描述该路线的特色..."
                      className="w-full px-5 py-4 bg-slate-50 border-2 border-transparent focus:border-violet-500 focus:bg-white rounded-2xl outline-none transition-all text-slate-800 resize-none leading-relaxed"
                    ></textarea>
                  </div>
                </div>
              </div>
            </div>

            {/* 距离与系数 */}
            <div className="lg:col-span-5 space-y-8">
              <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100">
                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-8 flex items-center gap-2">
                  <Sliders size={14} /> 核心模型字段 (Distance & Ratio)
                </h4>
                
                <div className="space-y-8">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-4 flex items-center gap-2">
                      <Ruler size={16} className="text-violet-500" /> 路线总距离 (TotalDistance)
                    </label>
                    <div className="relative">
                      <input 
                        type="number" 
                        value={formData.totalDistance}
                        onChange={(e) => setFormData({...formData, totalDistance: parseInt(e.target.value)})}
                        className="w-full px-6 py-5 bg-white border-2 border-violet-100 focus:border-violet-500 rounded-3xl outline-none transition-all text-3xl font-black text-violet-600 text-center"
                      />
                      <span className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-400 font-bold uppercase text-xs">Meters / 米</span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-4 flex items-center gap-2">
                      <Zap size={16} className="text-amber-500" /> 步数换算系数 (StepPerKm)
                    </label>
                    <div className="relative">
                      <input 
                        type="number" 
                        value={formData.stepPerKm}
                        onChange={(e) => setFormData({...formData, stepPerKm: parseInt(e.target.value)})}
                        className="w-full px-6 py-5 bg-white border-2 border-amber-100 focus:border-amber-500 rounded-3xl outline-none transition-all text-3xl font-black text-amber-600 text-center"
                      />
                      <span className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-400 font-bold uppercase text-xs">Default: 50</span>
                    </div>
                  </div>

                  <div className="p-5 bg-gradient-to-br from-violet-600 to-indigo-700 rounded-2xl text-white shadow-xl shadow-violet-100">
                    <div className="flex items-start gap-3">
                      <Info size={18} className="shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-bold mb-1">换算逻辑说明：</p>
                        <p className="text-[10px] opacity-90 leading-relaxed">
                          步数 = (总距离 / 1000) * 步数换算系数。基于当前配置，用户需要步行约 
                          <span className="underline mx-1">
                            {((formData.totalDistance / 1000) * formData.stepPerKm).toFixed(0)}
                          </span> 
                          步完成本路线。
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-10 border-t border-slate-50 flex items-center justify-end gap-6">
            <button 
              type="button"
              onClick={() => navigate(-1)}
              className="px-10 py-4 rounded-2xl text-slate-400 font-black hover:text-slate-800 transition-all"
            >
              放弃
            </button>
            <button 
              type="submit"
              className="px-16 py-4 rounded-2xl bg-violet-600 text-white font-black text-xl hover:bg-violet-700 hover:shadow-2xl transition-all shadow-xl shadow-violet-100 flex items-center gap-3"
            >
              <Save size={24} />
              {isEdit ? '更新模型数据' : '保存路线模型'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
