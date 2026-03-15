
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Gift, Plus, Trash2, Save, Image as ImageIcon, Percent, Database, Zap, AlertTriangle, TrendingUp, BarChart3, Info } from 'lucide-react';
import { useTreasureTask, useTreasureRewards } from '../../hooks/useMockData';
import { TreasureReward } from '../../types';

export const TreasureTaskView: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const { data: task, isLoading: isTaskLoading } = useTreasureTask(id || '');
  const { data: initialRewards, isLoading: isRewardsLoading } = useTreasureRewards(id);
  
  const [rewards, setRewards] = useState<TreasureReward[]>([]);

  // Initialize local state when data fetches
  useEffect(() => {
    if (initialRewards) {
      setRewards(initialRewards);
    }
  }, [initialRewards]);

  if (isTaskLoading || isRewardsLoading) return <div className="p-20 text-center font-bold text-slate-400">Loading...</div>;
  if (!task) return <div className="p-20 text-center font-bold">任务未找到</div>;

  const totalProb = rewards.reduce((sum, r) => sum + r.probability, 0);
  const actualTotalWon = rewards.reduce((sum, r) => sum + r.wonCount, 0);

  const addReward = () => {
    const newReward: TreasureReward = {
      id: `new-${Date.now()}`,
      taskId: task.id,
      prizeName: '新奖品',
      image: '',
      probability: 0,
      stock: 0,
      wonCount: 0
    };
    setRewards([...rewards, newReward]);
  };

  const updateReward = (id: string, field: keyof TreasureReward, value: any) => {
    setRewards(rewards.map(r => r.id === id ? { ...r, [field]: value } : r));
  };

  const removeReward = (id: string) => {
    setRewards(rewards.filter(r => r.id !== id));
  };

  return (
    <div className="w-full space-y-6 pb-20">
      {/* 顶部导航与操作栏 */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/treasure')}
            className="w-10 h-10 rounded-xl border border-slate-200 flex items-center justify-center text-slate-400 hover:text-slate-800 bg-white transition-all shadow-sm hover:border-amber-400"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h3 className="text-2xl font-black text-slate-800 tracking-tight">{task.name}</h3>
            <p className="text-slate-400 text-[10px] font-bold mt-0.5 uppercase tracking-widest">抽奖概率与奖项配置中心</p>
          </div>
        </div>
        
        <div className="flex flex-wrap items-center gap-3">
          <div className={`px-4 py-2 rounded-xl flex items-center gap-2 text-xs font-black border transition-all ${
            totalProb === 100 ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-rose-50 text-rose-600 border-rose-100'
          }`}>
             {totalProb === 100 ? <Zap size={14} /> : <AlertTriangle size={14} />}
             <span>当前总概率: {totalProb}%</span>
          </div>
          <button className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl flex items-center gap-2 hover:bg-indigo-700 hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-indigo-100 font-black text-sm">
            <Save size={18} /> 保存配置
          </button>
        </div>
      </div>

      {/* 数据监控看板 - 更紧凑布局 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm group hover:border-indigo-200 transition-all flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-[10px] font-black text-slate-400 uppercase flex items-center gap-2 tracking-[0.15em]">
               <TrendingUp size={12} className="text-indigo-400" /> 累计抽奖
            </p>
            <div className="flex items-baseline gap-1.5">
              <p className="text-3xl font-black text-slate-800 tabular-nums">{task.totalPoolCount.toLocaleString()}</p>
              <span className="text-slate-300 font-bold text-[10px] uppercase">次</span>
            </div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all">
             <TrendingUp size={24} />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm group hover:border-emerald-200 transition-all flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-[10px] font-black text-emerald-600 uppercase flex items-center gap-2 tracking-[0.15em]">
               <BarChart3 size={12} /> 累计中奖
            </p>
            <div className="flex items-baseline gap-1.5">
              <p className="text-3xl font-black text-emerald-700 tabular-nums">{actualTotalWon.toLocaleString()}</p>
              <span className="text-emerald-300 font-bold text-[10px] uppercase">份</span>
            </div>
            <p className="text-[10px] font-bold text-emerald-400">中奖率: {((actualTotalWon / (task.totalPoolCount || 1)) * 100).toFixed(1)}%</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-all">
             <BarChart3 size={24} />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm group hover:border-amber-200 transition-all flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-[10px] font-black text-amber-500 uppercase flex items-center gap-2 tracking-[0.15em]">
               <Gift size={12} /> 奖项种类
            </p>
            <div className="flex items-baseline gap-1.5">
              <p className="text-3xl font-black text-amber-600 tabular-nums">{rewards.length}</p>
              <span className="text-amber-300 font-bold text-[10px] uppercase">种</span>
            </div>
            <p className="text-[10px] text-slate-400 font-bold">配置生效中</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-amber-50 flex items-center justify-center text-amber-600 group-hover:bg-amber-600 group-hover:text-white transition-all">
             <Gift size={24} />
          </div>
        </div>
      </div>

      {/* 核心逻辑提示条 */}
      <div className="bg-indigo-50/50 border border-indigo-100/50 px-5 py-4 rounded-2xl flex gap-3 items-center">
        <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center shrink-0">
          <Info size={16} />
        </div>
        <p className="text-indigo-700/70 text-[11px] font-bold">
          配置说明：1. 确保概率总和为 100% 2. 库存为 0 的奖项将自动失效。
        </p>
      </div>

      {/* 奖项列表 - 全宽布局 */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-2">
          <h4 className="text-xl font-black text-slate-800 tracking-tight flex items-center gap-2">
            <span className="w-2 h-6 bg-rose-500 rounded-full shadow-sm"></span>
            奖项明细管理
          </h4>
          <button 
            onClick={addReward}
            className="bg-white border-2 border-rose-500 text-rose-500 px-5 py-2 rounded-xl text-xs font-black flex items-center gap-2 hover:bg-rose-500 hover:text-white hover:scale-105 active:scale-95 transition-all"
          >
            <Plus size={16} /> 添加新奖项
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {rewards.map((reward, index) => (
            <div key={reward.id} className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm hover:border-amber-200 hover:shadow-md transition-all flex flex-col lg:flex-row gap-6 items-center group/item relative overflow-hidden">
              <div className="w-24 h-24 lg:w-28 lg:h-28 rounded-2xl bg-slate-50 border-2 border-dashed border-slate-200 flex items-center justify-center shrink-0 overflow-hidden relative group/img">
                {reward.image ? (
                  <img src={reward.image} className="w-full h-full object-cover group-hover/item:scale-110 transition-transform duration-700" alt="" />
                ) : (
                  <ImageIcon className="text-slate-300 group-hover/item:text-amber-400 transition-colors" size={32} />
                )}
                <div className="absolute inset-0 bg-black/0 group-hover/img:bg-black/5 transition-all flex items-center justify-center">
                   <p className="text-[8px] font-black text-white opacity-0 group-hover/img:opacity-100 bg-black/40 px-2 py-0.5 rounded-full backdrop-blur-md">更换</p>
                </div>
              </div>

              <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6 w-full relative z-10">
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5 block">奖品名称</label>
                  <input 
                    type="text" 
                    value={reward.prizeName}
                    onChange={(e) => updateReward(reward.id, 'prizeName', e.target.value)}
                    placeholder="请输入奖品名"
                    className="w-full bg-slate-50 border-2 border-transparent focus:border-amber-500/30 focus:bg-white rounded-xl px-4 py-2.5 text-sm font-bold text-slate-800 outline-none transition-all"
                  />
                </div>
                
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5 block">中奖概率 (%)</label>
                  <div className="relative">
                    <Percent className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={14} />
                    <input 
                      type="number" 
                      value={reward.probability}
                      onChange={(e) => updateReward(reward.id, 'probability', parseFloat(e.target.value))}
                      className="w-full bg-slate-50 border-2 border-transparent focus:border-amber-500/30 focus:bg-white rounded-xl pl-9 pr-4 py-2.5 text-sm font-bold text-slate-800 outline-none transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5 block">剩余库存</label>
                  <div className="relative">
                    <Database className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={14} />
                    <input 
                      type="number" 
                      value={reward.stock}
                      onChange={(e) => updateReward(reward.id, 'stock', parseInt(e.target.value))}
                      className="w-full bg-slate-50 border-2 border-transparent focus:border-amber-500/30 focus:bg-white rounded-xl pl-9 pr-4 py-2.5 text-sm font-bold text-slate-800 outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="bg-indigo-50/50 rounded-xl px-4 py-2 flex flex-col justify-center border border-indigo-100 group-hover/item:bg-white transition-colors">
                  <label className="text-[9px] font-black text-indigo-400 uppercase tracking-widest mb-0.5">已中奖次数</label>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-xl font-black text-indigo-600 tabular-nums">{reward.wonCount.toLocaleString()}</span>
                    <span className="text-[10px] text-indigo-300 font-bold uppercase">Wins</span>
                  </div>
                </div>

                <div className="flex items-center justify-end">
                  <button 
                    onClick={() => removeReward(reward.id)}
                    className="w-11 h-11 flex items-center justify-center bg-rose-50 text-rose-500 rounded-xl hover:bg-rose-500 hover:text-white transition-all shadow-sm active:scale-90"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
            </div>
          ))}
          
          {rewards.length === 0 && (
            <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-slate-100">
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                 <Gift className="text-slate-200" size={32} />
              </div>
              <h4 className="text-lg font-black text-slate-800 mb-1">还未配置任何奖项</h4>
              <p className="text-slate-400 font-bold text-xs mb-6">点击添加第一个奖项开始配置</p>
              <button 
                onClick={addReward}
                className="px-8 py-3 bg-indigo-600 text-white rounded-xl font-black text-sm shadow-lg shadow-indigo-100 hover:scale-[1.05] active:scale-95 transition-all"
              >
                立即添加
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
