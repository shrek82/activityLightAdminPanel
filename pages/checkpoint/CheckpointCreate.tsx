
import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, Save, Image as ImageIcon, Plus, Gift, Info, Target, Map as MapIcon, Navigation2 } from 'lucide-react';
import { useActivities, useRoutes } from '../../hooks/useMockData';

export const CheckpointCreate: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  
  const initialRouteId = queryParams.get('routeId') || '';

  const { data: activities, isLoading: isActivitiesLoading } = useActivities();
  const { data: allRoutes, isLoading: isRoutesLoading } = useRoutes(); // Fetch all routes to filter
  
  const [formData, setFormData] = useState({
    name: '',
    goActivityId: '',
    routeId: initialRouteId,
    requiredStep: 1000,
    description: '',
    x: 0,
    y: 0,
    iconPath: '',
    sequence: 1
  });

  // Initialize activity ID when data is loaded
  useEffect(() => {
    if (activities.length > 0 && !formData.goActivityId) {
      // Try to find activity from route if initialRouteId exists
      if (initialRouteId && allRoutes.length > 0) {
        const route = allRoutes.find(r => r.id === initialRouteId);
        if (route) {
          setFormData(prev => ({ ...prev, goActivityId: route.goActivityId }));
          return;
        }
      }
      // Fallback to first activity
      setFormData(prev => ({ ...prev, goActivityId: activities[0].id }));
    }
  }, [activities, allRoutes, initialRouteId, formData.goActivityId]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: ['requiredStep', 'x', 'y', 'sequence'].includes(name) ? parseFloat(value) : value
    }));
  };

  const filteredRoutes = allRoutes.filter(r => r.goActivityId === formData.goActivityId);

  if (isActivitiesLoading || isRoutesLoading) {
    return <div className="p-20 text-center text-slate-400">Loading...</div>;
  }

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
          <h3 className="text-3xl font-black text-slate-800 tracking-tight">配置打卡站点</h3>
          <p className="text-slate-400 text-sm font-medium">配置打卡点坐标、序号及解锁步数模型</p>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] p-10 border border-slate-100 shadow-xl shadow-slate-200/20">
        <form className="space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Left Side: General Info & Logic */}
            <div className="space-y-10">
              <section className="space-y-6">
                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2">
                  <span className="w-1.5 h-4 bg-rose-500 rounded-full"></span> 关联属性 (Relations)
                </h4>
                
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-black text-slate-700 mb-2">所属活动 (GoActivityID)</label>
                    <select 
                      name="goActivityId"
                      value={formData.goActivityId}
                      onChange={handleInputChange}
                      className="w-full px-5 py-4 bg-slate-50 border-2 border-transparent focus:border-rose-500 focus:bg-white rounded-2xl outline-none transition-all text-slate-800 font-bold"
                    >
                      {activities.map(act => (
                        <option key={act.id} value={act.id}>{act.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-black text-slate-700 mb-2">所属路线 (RouteID)</label>
                    <select 
                      name="routeId"
                      value={formData.routeId}
                      onChange={handleInputChange}
                      className="w-full px-5 py-4 bg-slate-50 border-2 border-transparent focus:border-rose-500 focus:bg-white rounded-2xl outline-none transition-all text-slate-800 font-bold"
                    >
                      <option value="">请选择路线</option>
                      {filteredRoutes.map(r => (
                        <option key={r.id} value={r.id}>{r.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-black text-slate-700 mb-2">打卡点名称 (Name)</label>
                    <input 
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="例如：断桥残雪"
                      className="w-full px-6 py-5 bg-slate-50 border-2 border-transparent focus:border-rose-500 focus:bg-white rounded-2xl outline-none transition-all text-slate-800 font-black text-lg shadow-inner-sm"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-black text-slate-700 mb-2 flex items-center gap-2">
                        <Navigation2 size={14} className="text-rose-500" /> 解锁步数 (RequiredStep)
                      </label>
                      <input 
                        type="number" 
                        name="requiredStep"
                        value={formData.requiredStep}
                        onChange={handleInputChange}
                        className="w-full px-6 py-4 bg-slate-50 border-2 border-transparent focus:border-rose-500 focus:bg-white rounded-2xl outline-none transition-all text-slate-800 font-black"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-black text-slate-700 mb-2">排序序号 (Sequence)</label>
                      <input 
                        type="number" 
                        name="sequence"
                        value={formData.sequence}
                        onChange={handleInputChange}
                        className="w-full px-6 py-4 bg-slate-50 border-2 border-transparent focus:border-rose-500 focus:bg-white rounded-2xl outline-none transition-all text-slate-800 font-black"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-black text-slate-700 mb-2">站点描述 (Description)</label>
                    <textarea 
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      rows={5}
                      placeholder="写一些富有感染力的文案来鼓励已经走到这里的用户..."
                      className="w-full px-6 py-5 bg-slate-50 border-2 border-transparent focus:border-rose-500 focus:bg-white rounded-2xl outline-none transition-all text-slate-800 resize-none leading-relaxed font-medium"
                    ></textarea>
                  </div>
                </div>
              </section>
            </div>

            {/* Right Side: Coordinates & Visuals */}
            <div className="space-y-10">
              <section className="space-y-8 bg-slate-50 p-10 rounded-[2.5rem] border border-slate-100">
                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2">
                  <span className="w-1.5 h-4 bg-indigo-500 rounded-full"></span> 空间坐标与视觉 (Map & Visual)
                </h4>
                
                <div className="space-y-8">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-black text-slate-700 mb-2">地图 X 坐标</label>
                      <input 
                        type="number" 
                        step="0.000001"
                        name="x"
                        value={formData.x}
                        onChange={handleInputChange}
                        className="w-full px-6 py-4 bg-white border-2 border-transparent focus:border-indigo-500 rounded-2xl outline-none transition-all text-slate-800 font-black text-center"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-black text-slate-700 mb-2">地图 Y 坐标</label>
                      <input 
                        type="number" 
                        step="0.000001"
                        name="y"
                        value={formData.y}
                        onChange={handleInputChange}
                        className="w-full px-6 py-4 bg-white border-2 border-transparent focus:border-indigo-500 rounded-2xl outline-none transition-all text-slate-800 font-black text-center"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-black text-slate-700 mb-4">打卡点图标/预览 (IconPath)</label>
                    <div className="space-y-4">
                      <input 
                        type="text" 
                        name="iconPath"
                        value={formData.iconPath}
                        onChange={handleInputChange}
                        placeholder="输入图片 URL 或上传..."
                        className="w-full px-6 py-4 bg-white border-2 border-transparent focus:border-indigo-500 rounded-2xl outline-none transition-all text-slate-800 font-medium"
                      />
                      <div className="border-3 border-dashed border-slate-200 rounded-[2rem] p-10 text-center hover:border-indigo-300 hover:bg-white transition-all cursor-pointer group bg-slate-100/50">
                        {formData.iconPath ? (
                          <img src={formData.iconPath} className="w-full h-32 object-cover rounded-xl shadow-sm" alt="Preview" />
                        ) : (
                          <>
                            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-slate-300 mx-auto mb-4 group-hover:scale-110 group-hover:text-indigo-500 transition-all shadow-sm">
                              <ImageIcon size={32} />
                            </div>
                            <p className="text-sm text-slate-600 font-black tracking-tight">点击上传站点视觉图片</p>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-slate-200/50 flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-indigo-500 flex items-center justify-center text-white shrink-0 shadow-lg shadow-indigo-100">
                      <Info size={20} />
                    </div>
                    <p className="text-[11px] text-slate-500 leading-relaxed font-bold">
                      打卡点坐标 X/Y 应对应前端地图组件的实际坐标系。解锁步数 RequiredStep 决定了用户在路线中的进度展示。
                    </p>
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
              放弃
            </button>
            <button 
              type="submit"
              className="px-16 py-5 rounded-3xl bg-rose-600 text-white font-black text-xl hover:bg-rose-700 hover:shadow-2xl hover:scale-[1.03] active:scale-[0.97] transition-all shadow-xl shadow-rose-100 flex items-center gap-3"
            >
              <Save size={24} />
              保存打卡站点
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
