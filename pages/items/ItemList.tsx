
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, Search, Plus, Image as ImageIcon, Percent, Database, Trash2, Edit, AlertCircle, Zap, Timer, Shield, Info } from 'lucide-react';
import { useActivityContext } from '../../contexts/ActivityContext';
import { useActivity, useTreasureTasks, useTreasureRewards } from '../../hooks/useMockData';
import { TreasureReward } from '../../types';
import { PageHeader } from '../../components/common/PageHeader';
import { ActivitySelector } from '../../components/common/ActivitySelector';

export const ItemList: React.FC = () => {
  const { currentActivityId } = useActivityContext();
  const { data: currentActivity } = useActivity(currentActivityId);
  const { data: tasks } = useTreasureTasks(currentActivityId);
  
  // Logic to find items: Get items related to tasks of the current activity
  const relatedTask = tasks[0]; // Assuming one task per activity for now based on previous logic
  const { data: items } = useTreasureRewards(relatedTask?.id);

  const [searchTerm, setSearchTerm] = useState('');

  const displayItems = items.filter(r => {
    return r.prizeName.toLowerCase().includes(searchTerm.toLowerCase());
  });

  // 计算统计信息
  const totalProbability = displayItems.reduce((sum, item) => sum + item.probability, 0);
  const totalWonCount = displayItems.reduce((sum, item) => sum + item.wonCount, 0);

  const getEffectBadge = (item: TreasureReward) => {
     if (!item.effectType || item.effectType === 'NONE') {
        return (
           <div className="flex items-center gap-1 bg-slate-100 text-slate-500 px-2 py-0.5 rounded text-[9px] font-black uppercase border border-slate-200">
              <Package size={10} />
              实物/普通
           </div>
        );
     }

     if (item.effectType === 'INSTANT') {
        return (
           <div className="flex items-center gap-1 bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded text-[9px] font-black uppercase border border-emerald-100">
              <Zap size={10} />
              {item.effectFunction === 'STEP_MOD' ? '步数卡' : '即时卡'}
           </div>
        );
     }

     if (item.effectType === 'ONGOING') {
        if (item.effectFunction === 'SHIELD') {
           return (
              <div className="flex items-center gap-1 bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded text-[9px] font-black uppercase border border-indigo-100">
                 <Shield size={10} />
                 护盾卡
              </div>
           );
        }
        return (
           <div className="flex items-center gap-1 bg-rose-50 text-rose-600 px-2 py-0.5 rounded text-[9px] font-black uppercase border border-rose-100">
              <Timer size={10} />
              {item.effectValue && item.effectValue > 0 ? '加速卡' : (item.effectValue && item.effectValue < 0 ? '减速卡' : '状态卡')}
           </div>
        );
     }
     return null;
  };

  const getPropertyDetails = (item: TreasureReward) => {
      if (!item.effectType || item.effectType === 'NONE') {
          return <span className="text-slate-400">无特殊游戏属性</span>;
      }
      
      if (item.effectType === 'INSTANT') {
          if (item.effectFunction === 'STEP_MOD') {
              const val = item.effectValue || 0;
              return (
                  <span className="text-emerald-600 font-bold">
                      {val > 0 ? '增加' : '扣除'} {Math.abs(val).toLocaleString()} 步
                  </span>
              );
          }
      }

      if (item.effectType === 'ONGOING') {
          const duration = item.duration || 0;
          if (item.effectFunction === 'SHIELD') {
              return (
                  <span className="text-indigo-600 font-bold">
                      免疫 {duration} 分钟
                  </span>
              );
          }
          if (item.effectFunction === 'SPEED_MOD') {
              const val = item.effectValue || 0;
              return (
                  <span className="text-rose-600 font-bold">
                      {val > 0 ? '提速' : '减速'} {Math.abs(val)}% ({duration}分)
                  </span>
              );
          }
      }
      return <span className="text-slate-400">未知效果</span>;
  };

  return (
    <div className="space-y-6">
      <PageHeader
        badgeLabel="Item Management"
        badgeColor="amber"
        title={
          <>
            {currentActivity?.name || '未选择活动'}
            <span className="text-slate-300 text-sm font-bold">的道具库</span>
          </>
        }
        subtitle="管理用于抽奖或兑换的虚拟与实物道具"
        action={
          <>
            <ActivitySelector themeColor="amber" />
            <Link 
              to={`/items/create?activityId=${currentActivityId}`} 
              className="bg-amber-500 text-white px-6 py-4 rounded-2xl flex items-center gap-2 hover:bg-amber-600 hover:scale-[1.02] transition-all shadow-xl shadow-amber-100 font-black text-sm"
            >
              <Plus size={20} /> 添加道具
            </Link>
          </>
        }
      />

      {/* 统计信息卡片 - 紧凑型 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white px-6 py-4 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between group hover:border-amber-200 transition-all">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-amber-50 group-hover:text-amber-500 transition-all shrink-0">
               <Percent size={18} />
            </div>
            <p className="text-xs font-black text-slate-500 uppercase tracking-widest">
               总产出概率
            </p>
          </div>
          <div className="flex items-center gap-2">
             <span className={`text-xl font-black tabular-nums ${totalProbability > 100 ? 'text-rose-500' : 'text-slate-800'}`}>
                {totalProbability}%
             </span>
             {totalProbability > 100 && (
                <div className="flex items-center gap-1 text-[10px] text-rose-500 bg-rose-50 px-2 py-0.5 rounded font-bold">
                   <AlertCircle size={10} /> 异常
                </div>
             )}
          </div>
        </div>

        <div className="bg-white px-6 py-4 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between group hover:border-amber-200 transition-all">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-amber-50 group-hover:text-amber-500 transition-all shrink-0">
               <Database size={18} />
            </div>
            <p className="text-xs font-black text-slate-500 uppercase tracking-widest">
               总产出数量
            </p>
          </div>
          <span className="text-xl font-black text-slate-800 tabular-nums">
             {totalWonCount.toLocaleString()}
          </span>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-50 bg-white flex items-center gap-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
            <input 
              type="text" 
              placeholder="搜索道具名称..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-50 border-none rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/10 transition-all font-bold text-slate-700"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                <th className="px-8 py-5">道具信息 (Item & Properties)</th>
                <th className="px-8 py-5">产出概率</th>
                <th className="px-8 py-5 text-center">当前库存</th>
                <th className="px-8 py-5 text-center">已产出数</th>
                <th className="px-8 py-5 text-right">管理</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {displayItems.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/60 transition-colors group">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      {/* Icon Container: Rounded Full */}
                      <div className="w-12 h-12 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0 overflow-hidden relative p-1.5">
                        {item.image ? (
                           <img src={item.image} alt="" className="w-full h-full object-contain" />
                        ) : (
                           <ImageIcon size={18} className="text-slate-300" />
                        )}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                           <p className="font-black text-slate-800 text-sm leading-tight group-hover:text-amber-600 transition-colors">
                             {item.prizeName}
                           </p>
                           {getEffectBadge(item)}
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                            <div className="text-[10px] bg-slate-50 px-1.5 py-0.5 rounded border border-slate-100 inline-flex items-center gap-1">
                                <Info size={10} className="text-slate-400"/>
                                {getPropertyDetails(item)}
                            </div>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-1.5 text-slate-600 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100 w-fit text-xs font-black tabular-nums">
                      <Percent size={12} className="text-slate-400" />
                      {item.probability}%
                    </div>
                  </td>
                  <td className="px-8 py-6 text-center">
                    <div className="inline-flex items-center gap-2 text-slate-600 text-sm font-black tabular-nums">
                      <Database size={14} className="text-slate-300" />
                      {item.stock.toLocaleString()}
                    </div>
                  </td>
                  <td className="px-8 py-6 text-center">
                    <span className="text-amber-600 text-sm font-black tabular-nums">
                      {item.wonCount.toLocaleString()}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex items-center justify-end gap-2">
                       <Link 
                         to={`/items/edit/${item.id}?activityId=${currentActivityId}`}
                         className="w-9 h-9 flex items-center justify-center text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded-xl transition-all"
                       >
                         <Edit size={16} />
                       </Link>
                       <button className="w-9 h-9 flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all">
                         <Trash2 size={16} />
                       </button>
                    </div>
                  </td>
                </tr>
              ))}
              
              {!relatedTask && (
                <tr>
                   <td colSpan={5} className="px-8 py-10">
                      <div className="bg-amber-50 rounded-2xl p-6 flex gap-4 items-center">
                         <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center text-amber-600 shrink-0">
                            <AlertCircle size={20} />
                         </div>
                         <div>
                            <h4 className="font-black text-amber-800 text-sm">需要初始化配置</h4>
                            <p className="text-xs text-amber-700/70 mt-1 font-medium">该活动尚未初始化“抽奖任务池”，请点击“添加道具”将自动引导初始化。</p>
                         </div>
                      </div>
                   </td>
                </tr>
              )}

              {relatedTask && displayItems.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-8 py-20 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-200">
                        <Package size={32} />
                      </div>
                      <p className="text-slate-400 font-bold italic">该活动下暂无任何道具配置</p>
                    </div>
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
