
import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, useParams } from 'react-router-dom';
import { ArrowLeft, Save, Package, Image as ImageIcon, Percent, Database, Info, Link as LinkIcon, Zap, Shield, Timer } from 'lucide-react';
import { useActivities, useTreasureReward, useTreasureTasks } from '../../hooks/useMockData';
import { ItemEffectType, ItemEffectFunction } from '../../types';

export const ItemCreate: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams<{ id: string }>();
  const isEdit = !!id;
  const queryParams = new URLSearchParams(location.search);
  
  // Hooks data fetching
  const { data: activities, isLoading: isActivitiesLoading } = useActivities();
  const { data: itemToEdit, isLoading: isItemLoading } = useTreasureReward(id || '');
  const { data: allTasks, isLoading: isTasksLoading } = useTreasureTasks(); // Used to find parent task
  
  const initialActivityId = queryParams.get('activityId') || activities[0]?.id || '';

  const [formData, setFormData] = useState({
    activityId: initialActivityId,
    prizeName: '',
    image: '',
    description: '',
    probability: 10,
    stock: 100,
    effectType: 'NONE' as ItemEffectType,
    effectFunction: 'NONE' as ItemEffectFunction,
    effectValue: 0,
    duration: 0,
  });

  // Effect to populate data for Edit mode
  useEffect(() => {
    if (isEdit && itemToEdit && allTasks.length > 0) {
      // Find the activity associated with this item's task
      const parentTask = allTasks.find(t => t.id === itemToEdit.taskId);
      const activityId = parentTask?.activityId || initialActivityId;

      setFormData({
        activityId: activityId,
        prizeName: itemToEdit.prizeName,
        image: itemToEdit.image,
        description: itemToEdit.description || '',
        probability: itemToEdit.probability,
        stock: itemToEdit.stock,
        effectType: itemToEdit.effectType || 'NONE',
        effectFunction: itemToEdit.effectFunction || 'NONE',
        effectValue: itemToEdit.effectValue || 0,
        duration: itemToEdit.duration || 0,
      });
    } else if (!isEdit && activities.length > 0 && !formData.activityId) {
        setFormData(prev => ({...prev, activityId: activities[0].id }));
    }
  }, [itemToEdit, isEdit, allTasks, activities, initialActivityId]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: ['probability', 'stock', 'effectValue', 'duration'].includes(name) ? parseFloat(value) : value
    }));
  };

  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    e.target.select();
  };

  const handleEffectTypeSelect = (type: ItemEffectType) => {
    setFormData(prev => ({
        ...prev,
        effectType: type,
        // Reset functional fields when type changes
        effectFunction: type === 'NONE' ? 'NONE' : prev.effectFunction,
        effectValue: type === 'NONE' ? 0 : prev.effectValue,
        duration: type === 'NONE' ? 0 : prev.duration
    }));
  };

  if (isActivitiesLoading || (isEdit && isItemLoading) || isTasksLoading) {
      return <div className="p-20 text-center font-bold text-slate-400">Loading Configuration...</div>;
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
          <h3 className="text-3xl font-black text-slate-800 tracking-tight">{isEdit ? '编辑道具' : '添加新道具'}</h3>
          <p className="text-slate-400 text-sm font-medium">配置道具（奖品）的图标、库存及掉落概率</p>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] p-10 border border-slate-100 shadow-xl shadow-slate-200/20 relative overflow-hidden">
        {/* Background Decoration */}
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-amber-50 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
        
        <form className="relative z-10 w-full space-y-10">
          
          {/* Section 1: Basic Scope */}
          <section className="space-y-6">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-4 mb-6">
              <div className="w-8 h-8 rounded-xl bg-amber-100 flex items-center justify-center text-amber-600">
                <Package size={18} />
              </div>
              <h4 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">基础配置 (Basic Config)</h4>
            </div>
            
            <div className="group">
              <label className="block text-sm font-black text-slate-700 mb-3 ml-1">所属活动 (Activity Scope)</label>
              <select 
                name="activityId"
                value={formData.activityId}
                onChange={handleInputChange}
                disabled={isEdit}
                className={`w-full px-6 py-4 bg-slate-50 border-2 border-transparent focus:border-amber-500 focus:bg-white rounded-2xl outline-none transition-all text-slate-800 font-bold appearance-none ${isEdit ? 'opacity-60 cursor-not-allowed' : ''}`}
              >
                {activities.map(act => (
                  <option key={act.id} value={act.id}>{act.name}</option>
                ))}
              </select>
            </div>
          </section>

          {/* Section 2: Visual Icon (Moved Here) */}
          <section className="bg-slate-50/50 rounded-3xl p-6 border border-slate-100">
            <label className="block text-sm font-black text-slate-700 mb-4 ml-1">道具图标 (Icon)</label>
            <div className="flex flex-col md:flex-row gap-8 items-start">
              {/* Preview Box */}
              <div className="shrink-0">
                <div className="w-32 h-32 bg-white rounded-2xl border-2 border-slate-200 shadow-sm flex items-center justify-center overflow-hidden relative group cursor-pointer">
                  {formData.image ? (
                    <img src={formData.image} alt="Preview" className="w-full h-full object-contain p-2" />
                  ) : (
                    <div className="flex flex-col items-center gap-2 text-slate-300">
                        <ImageIcon size={24} />
                        <span className="text-[10px] font-black">PREVIEW</span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 bg-black/60 text-white px-3 py-1 rounded-full text-[10px] font-black backdrop-blur-md transition-opacity">
                        128 x 128
                      </span>
                  </div>
                </div>
              </div>

              {/* Input Area */}
              <div className="flex-1 w-full space-y-4">
                 <div>
                    <div className="relative">
                      <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={16} />
                      <input 
                        type="text" 
                        name="image"
                        value={formData.image}
                        onChange={handleInputChange}
                        placeholder="输入图标链接 (https://...)"
                        className="w-full pl-11 pr-4 py-3 bg-white border-2 border-transparent focus:border-indigo-500 rounded-xl outline-none transition-all text-sm font-bold text-slate-700"
                      />
                    </div>
                    <p className="text-[10px] text-slate-400 font-bold mt-2 ml-1">
                      推荐使用透明背景的 PNG/SVG 图片，建议尺寸 128x128 像素。
                    </p>
                 </div>
                 
                 <div className="flex items-start gap-2 bg-amber-50 p-3 rounded-xl border border-amber-100">
                    <Info size={14} className="text-amber-500 mt-0.5 shrink-0" />
                    <p className="text-[10px] text-amber-700 font-medium leading-relaxed">
                      如果没有合适的图标，系统将使用默认的宝箱图标代替。
                    </p>
                 </div>
              </div>
            </div>
          </section>

          {/* Section 3: Name & Stats */}
          <section className="space-y-8">
            <div className="group">
              <label className="block text-sm font-black text-slate-700 mb-3 ml-1">道具名称 (Name)</label>
              <input 
                type="text" 
                name="prizeName"
                value={formData.prizeName}
                onChange={handleInputChange}
                placeholder="例如：定制运动水壶"
                className="w-full px-6 py-5 bg-slate-50 border-2 border-transparent focus:border-amber-500 focus:bg-white rounded-2xl outline-none transition-all text-slate-800 font-black text-lg shadow-inner-sm"
              />
            </div>

            <div className="group">
              <label className="block text-sm font-black text-slate-700 mb-3 ml-1">道具说明 (Description)</label>
              <textarea 
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows={3}
                placeholder="简要描述道具用途，用户在背包中点击时将看到此说明..."
                className="w-full px-6 py-5 bg-slate-50 border-2 border-transparent focus:border-amber-500 focus:bg-white rounded-2xl outline-none transition-all text-slate-800 font-medium resize-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                  <label className="block text-sm font-black text-slate-700 mb-3 ml-1 flex items-center gap-2">
                      <Percent size={14} className="text-amber-500" /> 掉落概率 (%)
                  </label>
                  <input 
                    type="number" 
                    name="probability"
                    value={formData.probability}
                    onChange={handleInputChange}
                    onFocus={handleFocus}
                    className="w-full px-6 py-4 bg-slate-50 border-2 border-transparent focus:border-amber-500 focus:bg-white rounded-2xl outline-none transition-all text-slate-800 font-black text-lg"
                  />
              </div>
              <div>
                  <label className="block text-sm font-black text-slate-700 mb-3 ml-1 flex items-center gap-2">
                      <Database size={14} className="text-slate-400" /> 初始库存 (Stock)
                  </label>
                  <input 
                    type="number" 
                    name="stock"
                    value={formData.stock}
                    onChange={handleInputChange}
                    onFocus={handleFocus}
                    className="w-full px-6 py-4 bg-slate-50 border-2 border-transparent focus:border-amber-500 focus:bg-white rounded-2xl outline-none transition-all text-slate-800 font-black text-lg"
                  />
              </div>
            </div>
          </section>

          {/* Section 4: Functional Effects */}
          <section className="bg-slate-50 rounded-3xl p-8 border border-slate-100 space-y-8">
             <div className="flex items-center gap-3 border-b border-slate-200 pb-4">
                <div className="w-8 h-8 rounded-xl bg-indigo-100 flex items-center justify-center text-indigo-600">
                   <Zap size={18} />
                </div>
                <h4 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">功能效果配置 (Effects)</h4>
             </div>

             {/* Effect Type Selector */}
             <div>
                <label className="block text-sm font-black text-slate-700 mb-4 ml-1">道具效果分类</label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                   {/* Option 1: None */}
                   <div 
                     onClick={() => handleEffectTypeSelect('NONE')}
                     className={`cursor-pointer rounded-2xl p-4 border-2 transition-all flex items-center gap-3 ${formData.effectType === 'NONE' ? 'bg-white border-indigo-500 shadow-lg shadow-indigo-100' : 'bg-white border-transparent hover:border-slate-200'}`}
                   >
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${formData.effectType === 'NONE' ? 'bg-indigo-100 text-indigo-600' : 'bg-slate-100 text-slate-400'}`}>
                         <Package size={20} />
                      </div>
                      <div>
                         <p className={`font-black text-sm ${formData.effectType === 'NONE' ? 'text-indigo-900' : 'text-slate-600'}`}>无特殊效果</p>
                         <p className="text-[10px] text-slate-400 font-bold mt-0.5">普通奖品/实物</p>
                      </div>
                   </div>

                   {/* Option 2: Instant */}
                   <div 
                     onClick={() => handleEffectTypeSelect('INSTANT')}
                     className={`cursor-pointer rounded-2xl p-4 border-2 transition-all flex items-center gap-3 ${formData.effectType === 'INSTANT' ? 'bg-white border-emerald-500 shadow-lg shadow-emerald-100' : 'bg-white border-transparent hover:border-slate-200'}`}
                   >
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${formData.effectType === 'INSTANT' ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-400'}`}>
                         <Zap size={20} />
                      </div>
                      <div>
                         <p className={`font-black text-sm ${formData.effectType === 'INSTANT' ? 'text-emerald-900' : 'text-slate-600'}`}>一次性效果</p>
                         <p className="text-[10px] text-slate-400 font-bold mt-0.5">立即生效 (One-shot)</p>
                      </div>
                   </div>

                   {/* Option 3: Ongoing */}
                   <div 
                     onClick={() => handleEffectTypeSelect('ONGOING')}
                     className={`cursor-pointer rounded-2xl p-4 border-2 transition-all flex items-center gap-3 ${formData.effectType === 'ONGOING' ? 'bg-white border-rose-500 shadow-lg shadow-rose-100' : 'bg-white border-transparent hover:border-slate-200'}`}
                   >
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${formData.effectType === 'ONGOING' ? 'bg-rose-100 text-rose-600' : 'bg-slate-100 text-slate-400'}`}>
                         <Timer size={20} />
                      </div>
                      <div>
                         <p className={`font-black text-sm ${formData.effectType === 'ONGOING' ? 'text-rose-900' : 'text-slate-600'}`}>持续性效果</p>
                         <p className="text-[10px] text-slate-400 font-bold mt-0.5">持续 Buff / Debuff</p>
                      </div>
                   </div>
                </div>
             </div>

             {/* Conditional Fields: Instant */}
             {formData.effectType === 'INSTANT' && (
                <div className="bg-white p-6 rounded-2xl border border-slate-100 space-y-6 animate-in slide-in-from-top-2 duration-300">
                   <div className="flex items-center gap-2 text-emerald-600 mb-2">
                      <Zap size={16} />
                      <span className="text-xs font-black uppercase">一次性效果参数</span>
                   </div>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                         <label className="block text-xs font-black text-slate-500 mb-2 uppercase">作用类型</label>
                         <select 
                            name="effectFunction"
                            value={formData.effectFunction}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent focus:border-emerald-500 rounded-xl outline-none font-bold text-slate-700 text-sm"
                         >
                            <option value="NONE">请选择...</option>
                            <option value="STEP_MOD">增减步数 (Step Modification)</option>
                         </select>
                      </div>
                      <div>
                         <label className="block text-xs font-black text-slate-500 mb-2 uppercase">步数变化量 (+/-)</label>
                         <input 
                            type="number" 
                            name="effectValue"
                            value={formData.effectValue}
                            onChange={handleInputChange}
                            onFocus={handleFocus}
                            placeholder="例如: 1000 或 -500"
                            className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent focus:border-emerald-500 rounded-xl outline-none font-black text-slate-800 text-sm"
                         />
                      </div>
                   </div>
                </div>
             )}

             {/* Conditional Fields: Ongoing */}
             {formData.effectType === 'ONGOING' && (
                <div className="bg-white p-6 rounded-2xl border border-slate-100 space-y-6 animate-in slide-in-from-top-2 duration-300">
                   <div className="flex items-center gap-2 text-rose-600 mb-2">
                      <Timer size={16} />
                      <span className="text-xs font-black uppercase">持续性效果参数</span>
                   </div>
                   <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div>
                         <label className="block text-xs font-black text-slate-500 mb-2 uppercase">Buff 类型</label>
                         <select 
                            name="effectFunction"
                            value={formData.effectFunction}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent focus:border-rose-500 rounded-xl outline-none font-bold text-slate-700 text-sm"
                         >
                            <option value="NONE">请选择...</option>
                            <option value="SPEED_MOD">速度倍率 (Speed Multiplier)</option>
                            <option value="SHIELD">无敌护盾 (Shield)</option>
                         </select>
                      </div>
                      
                      {/* Shield doesn't need value */}
                      {formData.effectFunction !== 'SHIELD' && (
                         <div>
                            <label className="block text-xs font-black text-slate-500 mb-2 uppercase">效果强度 (%)</label>
                            <div className="relative">
                               <input 
                                  type="number" 
                                  name="effectValue"
                                  value={formData.effectValue}
                                  onChange={handleInputChange}
                                  onFocus={handleFocus}
                                  placeholder="例如: 20 (即 +20%)"
                                  className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent focus:border-rose-500 rounded-xl outline-none font-black text-slate-800 text-sm"
                               />
                               <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-xs">%</span>
                            </div>
                         </div>
                      )}

                      <div>
                         <label className="block text-xs font-black text-slate-500 mb-2 uppercase">持续时长 (分钟)</label>
                         <div className="relative">
                            <input 
                               type="number" 
                               name="duration"
                               value={formData.duration}
                               onChange={handleInputChange}
                               onFocus={handleFocus}
                               placeholder="例如: 30"
                               className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent focus:border-rose-500 rounded-xl outline-none font-black text-slate-800 text-sm"
                            />
                            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-xs">MIN</span>
                         </div>
                      </div>
                   </div>
                   <div className="text-[10px] text-slate-400 font-bold leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-100">
                      提示：正数百分比为增益（如 +20% 速度），负数为减益。护盾状态下用户将免疫所有负面效果。
                   </div>
                </div>
             )}
          </section>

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
              保存道具
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
